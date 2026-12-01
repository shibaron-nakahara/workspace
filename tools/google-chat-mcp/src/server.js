#!/usr/bin/env node
// Google Chat を読むだけの MCP サーバー（stdio）。
// 起動: node tools/google-chat-mcp/src/server.js
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import { loadAuthorizedClient } from './auth.js';
import { ChatReader, slimMessage, slimSpace, emojiLabel } from './chat.js';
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

const server = new McpServer({ name: 'google-chat', version: '0.1.0' });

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

await server.connect(new StdioServerTransport());
