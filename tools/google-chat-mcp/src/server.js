#!/usr/bin/env node
// Google Chat の MCP サーバー（stdio）。読む道具4つ＋送る道具1つ（send_message）。
// 起動: node tools/google-chat-mcp/src/server.js
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import fs from 'node:fs';
import { loadAuthorizedClient, SEND_SCOPE, SEND_LOG_PATH } from './auth.js';
import { ChatReader, slimMessage, slimSpace, emojiLabel, messageUrl } from './chat.js';
import { toRfc3339, jst } from './time.js';

let reader;
function getReader() {
  if (!reader) reader = new ChatReader(loadAuthorizedClient());
  return reader;
}

const ok = (data) => ({ content: [{ type: 'text', text: JSON.stringify(data, null, 2) }] });
const fail = (e) => ({ isError: true, content: [{ type: 'text', text: e.message || String(e) }] });
const wrap = (fn) => async (args) => {
  try {
    return ok(await fn(args));
  } catch (e) {
    return fail(e);
  }
};

const readOnly = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true };

const server = new McpServer({ name: 'google-chat', version: '0.2.0' });

server.registerTool(
  'list_spaces',
  {
    title: 'スペースの一覧',
    description:
      '自分が参加している Google Chat のスペース・グループ・DM の一覧（読むだけ）。name（spaces/…）と表示名を返す。',
    inputSchema: {
      type: z
        .enum(['SPACE', 'GROUP_CHAT', 'DIRECT_MESSAGE', 'all'])
        .default('SPACE')
        .describe('SPACE=名前つきスペース、GROUP_CHAT=名前なしのグループ、DIRECT_MESSAGE=1対1、all=全部'),
      query: z.string().optional().describe('表示名にこの言葉を含むものだけ'),
      limit: z.number().int().min(1).max(1000).default(200),
    },
    annotations: readOnly,
  },
  wrap(async ({ type, query, limit }) => {
    let spaces = await getReader().listSpaces({ type, limit: query ? 5000 : limit });
    if (query) spaces = spaces.filter((s) => (s.displayName || '').includes(query));
    return spaces.slice(0, limit).map(slimSpace);
  }),
);

server.registerTool(
  'read_messages',
  {
    title: 'メッセージを読む',
    description:
      'スペースのメッセージを読む（既定は新しい順）。期間・件数・スレッドでしぼれる。各メッセージに付いたリアクション（✅ など）の数も返す。',
    inputSchema: {
      space: z.string().describe('spaces/… の名前、またはスペースの表示名（例：システム改修依頼）'),
      since: z.string().optional().describe('この時刻より後。例：24h・7d・2026-12-01・2026-12-01T09:00（日付だけ・時刻だけは日本時間）'),
      until: z.string().optional().describe('この時刻より前（書き方は since と同じ）'),
      thread: z.string().optional().describe('このスレッドだけ（spaces/…/threads/… または threads/ の後ろの ID）'),
      limit: z.number().int().min(1).max(500).default(30),
      order: z.enum(['newest', 'oldest']).default('newest'),
    },
    annotations: readOnly,
  },
  wrap(async ({ space, since, until, thread, limit, order }) => {
    const r = await getReader().listMessages({
      space,
      since: toRfc3339(since),
      until: toRfc3339(until),
      thread,
      limit,
      order,
    });
    return {
      space: r.space,
      count: r.messages.length,
      messages: r.messages.map((m) => ({ ...slimMessage(m), createTimeJst: jst(m.createTime) })),
    };
  }),
);

server.registerTool(
  'get_message',
  {
    title: 'メッセージを1件読む',
    description: 'メッセージを1件だけ読む（name は spaces/…/messages/…）。',
    inputSchema: { message: z.string().describe('spaces/…/messages/…') },
    annotations: readOnly,
  },
  wrap(async ({ message }) => {
    const m = await getReader().getMessage(message);
    return { ...slimMessage(m), createTimeJst: jst(m.createTime) };
  }),
);

server.registerTool(
  'get_reactions',
  {
    title: 'リアクションを読む',
    description:
      'メッセージに付いたリアクションを、だれが付けたか込みで読む。emoji を指定すると、その絵文字（例：✅）だけ。hasReaction で有無がすぐわかる。',
    inputSchema: {
      message: z.string().describe('spaces/…/messages/…'),
      emoji: z.string().optional().describe('しぼりこむ絵文字（例：✅）'),
    },
    annotations: readOnly,
  },
  wrap(async ({ message, emoji }) => {
    const list = await getReader().listReactions({ message, emoji });
    return {
      message,
      emoji: emoji || null,
      hasReaction: list.length > 0,
      count: list.length,
      reactions: list.map((r) => ({ emoji: emojiLabel(r.emoji), user: r.user?.name, userType: r.user?.type })),
    };
  }),
);

// 送った記録：~/.config/google-chat-mcp/sent.log に1行ずつ（日時・スペース・本文の先頭）
function logSent(entry) {
  try {
    fs.appendFileSync(SEND_LOG_PATH, JSON.stringify(entry) + '\n', { mode: 0o600 });
  } catch {
    // 記録に失敗しても、送ったこと自体は結果で返す
  }
}

const head = (t, n = 40) => (t.length > n ? `${t.slice(0, n)}…` : t);

server.registerTool(
  'send_message',
  {
    title: 'メッセージを送る（中原さんの名前で）',
    description: [
      'Google Chat のスペースにメッセージを1通送る。送った言葉は中原さんのアカウントから送ったことになる。',
      '【必ず守る】中原さんが文面を OK したものだけ送る。',
      '送る前に、チャットで中原さんに「送り先のスペース名」と「本文（少なくとも先頭）」を見せて、OK をもらってから呼ぶこと。',
      'OK をもらった文面から1文字も変えない。変えたくなったら、もう一度見せて OK をもらう。',
      '1回の呼び出しで送るのは1通だけ。何通も送るときは、1通ずつ OK をもらって1回ずつ呼ぶ。',
      'thread を付けると、そのスレッドへの返信になる（スレッドが見つからないときは送らずにエラー）。',
      'space に表示名を使ったとき、当てはまるスペースが複数あれば送らずにエラーになる。',
      '送ったら、返ってきた URL を中原さんに伝える。',
    ].join('\n'),
    inputSchema: {
      space: z.string().min(1).describe('送り先：spaces/… の名前、またはスペースの表示名（例：システム改修依頼）'),
      text: z.string().min(1).max(4000).describe('本文。中原さんが OK した文面をそのまま'),
      thread: z
        .string()
        .optional()
        .describe('返信先のスレッド（spaces/…/threads/… または threads/ の後ろの ID）。付けなければ新しいスレッド'),
      approved: z
        .literal(true)
        .describe('中原さんがこの送り先と文面を OK したら true。OK をもらっていなければ呼ばない'),
    },
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: true },
  },
  wrap(async ({ space, text, thread }) => {
    const r = getReader();
    if (!r.auth.grantedScopes?.includes(SEND_SCOPE)) {
      throw new Error(
        'まだ送る許可がありません。中原さんが tools/google-chat-mcp で npm run login をやり直し、「メッセージの作成」を「許可」する必要があります（dev-env/google-chat.md）。送っていません。',
      );
    }
    if (!text.trim()) throw new Error('本文が空です。送っていません。');
    const sent = await r.sendMessage({ space, text, thread });
    const m = sent.message;
    let displayName = null;
    try {
      displayName = (await r.getSpace(sent.space)).displayName || null;
    } catch {
      // 名前が取れなくても送れたことは返す
    }
    const url = messageUrl(m);
    logSent({
      time: jst(m.createTime || new Date().toISOString()),
      space: sent.space,
      spaceName: displayName,
      thread: m.thread?.name,
      message: m.name,
      head: head(text),
    });
    return {
      sent: true,
      space: sent.space,
      spaceName: displayName,
      message: m.name,
      thread: m.thread?.name,
      url,
      createTimeJst: jst(m.createTime),
      textHead: head(text),
    };
  }),
);

await server.connect(new StdioServerTransport());
