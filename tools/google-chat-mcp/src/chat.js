// Google Chat API の呼び出し。
// 読むのは GET。書き込みは「メッセージを1通作る（POST spaces/…/messages）」だけ。編集・削除は呼ばない。
const BASE = 'https://chat.googleapis.com/v1/';

export class ChatReader {
  constructor(authClient) {
    this.auth = authClient;
    this.spaceCache = null;
  }

  async get(path, params = {}) {
    const url = new URL(path, BASE);
    for (const [k, v] of Object.entries(params)) {
      if (v !== undefined && v !== null && v !== '') url.searchParams.set(k, String(v));
    }
    try {
      const res = await this.auth.request({ url: url.toString(), method: 'GET' });
      return res.data;
    } catch (e) {
      const status = e.response?.status;
      const msg = e.response?.data?.error?.message || e.message;
      throw new Error(explain(status, msg));
    }
  }

  // メッセージを1通だけ送る。thread を付けるとそのスレッドへの返信（スレッドが無ければ送らずにエラー）。
  async sendMessage({ space, text, thread }) {
    const parent = await this.resolveSpace(space);
    const body = { text };
    const params = {};
    if (thread) {
      const t = thread.trim();
      const threadName = t.startsWith('spaces/') ? t : `${parent}/threads/${t.replace(/^threads\//, '')}`;
      if (!threadName.startsWith(`${parent}/threads/`)) {
        throw new Error(`スレッド ${threadName} は送り先のスペース ${parent} のものではありません。送っていません。`);
      }
      body.thread = { name: threadName };
      params.messageReplyOption = 'REPLY_MESSAGE_OR_FAIL';
    }
    const url = new URL(`${parent}/messages`, BASE);
    for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
    try {
      const res = await this.auth.request({ url: url.toString(), method: 'POST', data: body });
      return { space: parent, message: res.data };
    } catch (e) {
      const status = e.response?.status;
      const msg = e.response?.data?.error?.message || e.message;
      throw new Error(explain(status, msg, 'send'));
    }
  }

  async getSpace(name) {
    return this.get(name);
  }

  async listSpaces({ type = 'all', limit = 200 } = {}) {
    const filter =
      type === 'all'
        ? undefined
        : `spaceType = "${type}"`;
    const out = [];
    let pageToken;
    do {
      const data = await this.get('spaces', { pageSize: 1000, pageToken, filter });
      out.push(...(data.spaces || []));
      pageToken = data.nextPageToken;
    } while (pageToken && out.length < limit);
    return out.slice(0, limit);
  }

  // 「spaces/AAAA」でも、スペースの表示名（例：システム改修依頼）でも受け付ける
  async resolveSpace(spaceOrName) {
    const s = spaceOrName.trim();
    if (s.startsWith('spaces/')) return s;
    if (!this.spaceCache) this.spaceCache = await this.listSpaces({ type: 'all', limit: 5000 });
    const exact = this.spaceCache.filter((sp) => sp.displayName === s);
    const hits = exact.length ? exact : this.spaceCache.filter((sp) => (sp.displayName || '').includes(s));
    if (hits.length === 1) return hits[0].name;
    if (hits.length === 0) {
      this.spaceCache = null; // 新しいスペースかもしれないので次回は取り直す
      throw new Error(`「${s}」という名前のスペースが見つかりません。list_spaces で名前を確かめてください。`);
    }
    throw new Error(
      `「${s}」に当てはまるスペースが複数あります: ` +
        hits.map((h) => `${h.displayName}（${h.name}）`).join(' / ') +
        '。spaces/… の形で指定してください。',
    );
  }

  async listMessages({ space, since, until, thread, limit = 30, order = 'newest' }) {
    const parent = await this.resolveSpace(space);
    const filters = [];
    if (since) filters.push(`createTime > "${since}"`);
    if (until) filters.push(`createTime < "${until}"`);
    if (thread) filters.push(`thread.name = ${thread.startsWith('spaces/') ? thread : `${parent}/threads/${thread}`}`);
    const out = [];
    let pageToken;
    do {
      const data = await this.get(`${parent}/messages`, {
        pageSize: Math.min(1000, limit - out.length),
        pageToken,
        filter: filters.join(' AND ') || undefined,
        orderBy: order === 'oldest' ? 'createTime asc' : 'createTime desc',
      });
      out.push(...(data.messages || []));
      pageToken = data.nextPageToken;
    } while (pageToken && out.length < limit);
    return { space: parent, messages: out.slice(0, limit) };
  }

  async getMessage(name) {
    return this.get(name);
  }

  async listReactions({ message, emoji }) {
    const filter = emoji ? `emoji.unicode = "${emoji}"` : undefined;
    const out = [];
    let pageToken;
    do {
      const data = await this.get(`${message}/reactions`, { pageSize: 200, pageToken, filter });
      out.push(...(data.reactions || []));
      pageToken = data.nextPageToken;
    } while (pageToken && out.length < 1000);
    return out;
  }
}

function explain(status, msg, kind = 'read') {
  if (kind === 'send' && status === 403)
    return `送る許可がありません。送る許可を足したあとに npm run login をやり直したか・そのスペースの参加者か を確かめてください。送っていません。（${msg}）`;
  if (kind === 'send' && status === 400 && /thread/i.test(msg))
    return `返信先のスレッドが見つかりません。新しいスレッドには送っていません。（${msg}）`;
  if (status === 401) return `ログインが切れています。tools/google-chat-mcp で npm run login をやり直してください。（${msg}）`;
  if (status === 403)
    return `読む許可がありません。Chat API が有効か・Chat アプリの構成が済んでいるか・そのスペースの参加者か を確かめてください。（${msg}）`;
  if (status === 404) return `見つかりません。スペースやメッセージの名前を確かめてください。（${msg}）`;
  if (status === 429) return `Google 側の回数制限にかかりました。少し待ってからもう一度。（${msg}）`;
  return `Google Chat API のエラー${status ? `（${status}）` : ''}: ${msg}`;
}

// 返す形を短くそろえる（ボットが読みやすいように）
export function slimSpace(sp) {
  return {
    name: sp.name,
    displayName: sp.displayName || null,
    type: sp.spaceType,
    threaded: sp.spaceThreadingState === 'THREADED_MESSAGES' || undefined,
    lastActiveTime: sp.lastActiveTime,
    uri: sp.spaceUri,
  };
}

export function emojiLabel(e) {
  return e?.unicode || (e?.customEmoji ? `:${e.customEmoji.emojiName || e.customEmoji.uid}:` : '?');
}

export function slimMessage(m) {
  return {
    name: m.name,
    createTime: m.createTime,
    updated: m.lastUpdateTime || undefined,
    deleted: m.deleteTime ? true : undefined,
    sender: m.sender ? { id: m.sender.name, type: m.sender.type, displayName: m.sender.displayName || undefined } : undefined,
    text: m.text ?? m.formattedText ?? '',
    thread: m.thread?.name,
    isReply: m.threadReply || undefined,
    attachments: m.attachment?.length ? m.attachment.map((a) => a.contentName || a.name) : undefined,
    reactions: m.emojiReactionSummaries?.length
      ? m.emojiReactionSummaries.map((r) => ({ emoji: emojiLabel(r.emoji), count: r.reactionCount }))
      : undefined,
  };
}

// 送ったメッセージを開く URL（Chat の画面の形：room/スペース/スレッド/メッセージ）
export function messageUrl(m) {
  const spaceId = m.name?.split('/')[1];
  const threadId = m.thread?.name?.split('/').pop();
  const msgId = m.name?.split('/').pop()?.split('.')[0];
  if (!spaceId || !threadId || !msgId) return undefined;
  return `https://chat.google.com/room/${spaceId}/${threadId}/${msgId}`;
}
