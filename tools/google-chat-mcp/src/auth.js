// 鍵（OAuth クライアント）とトークンの読み書き。
// 置き場所はこのパソコンの中だけ: ~/.config/google-chat-mcp/（リポジトリには入れない）
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { OAuth2Client } from 'google-auth-library';

// 許可：読む2つ＋メッセージを送る1つ（2026-12-02 足した）。
// 編集・削除・スペースの作成などの許可はここに足さないこと。
export const SEND_SCOPE = 'https://www.googleapis.com/auth/chat.messages.create';
export const SCOPES = [
  'https://www.googleapis.com/auth/chat.spaces.readonly',
  'https://www.googleapis.com/auth/chat.messages.readonly',
  SEND_SCOPE,
];

export const CONFIG_DIR =
  process.env.GOOGLE_CHAT_MCP_DIR || path.join(os.homedir(), '.config', 'google-chat-mcp');
export const CLIENT_PATH = path.join(CONFIG_DIR, 'client_secret.json');
export const TOKEN_PATH = path.join(CONFIG_DIR, 'token.json');
export const SEND_LOG_PATH = path.join(CONFIG_DIR, 'sent.log');

export function readClientConfig() {
  if (!fs.existsSync(CLIENT_PATH)) {
    throw new Error(
      `OAuth クライアントの JSON が見つかりません: ${CLIENT_PATH}\n` +
        'Google Cloud でダウンロードした JSON をこの名前で置いてください（dev-env/google-chat.md）。',
    );
  }
  const raw = JSON.parse(fs.readFileSync(CLIENT_PATH, 'utf8'));
  const c = raw.installed || raw.web;
  if (!c || !c.client_id || !c.client_secret) {
    throw new Error('OAuth クライアントの JSON の形が違います。「デスクトップ アプリ」で作った JSON を置いてください。');
  }
  if (!raw.installed) {
    throw new Error('「ウェブ アプリ」の JSON です。「デスクトップ アプリ」で作り直してください。');
  }
  return { clientId: c.client_id, clientSecret: c.client_secret };
}

export function writePrivateFile(file, data) {
  fs.mkdirSync(path.dirname(file), { recursive: true, mode: 0o700 });
  fs.writeFileSync(file, data, { mode: 0o600 });
  fs.chmodSync(file, 0o600);
}

// サーバー用：保存済みトークンで動く OAuth クライアントを返す。
// アクセストークンの更新は google-auth-library が自動で行い、新しい値はファイルに書き戻す。
export function loadAuthorizedClient() {
  const { clientId, clientSecret } = readClientConfig();
  if (!fs.existsSync(TOKEN_PATH)) {
    throw new Error(
      `まだログインしていません（${TOKEN_PATH} がありません）。\n` +
        'tools/google-chat-mcp で `npm run login` を1回実行してください。',
    );
  }
  const tokens = JSON.parse(fs.readFileSync(TOKEN_PATH, 'utf8'));
  const client = new OAuth2Client({ clientId, clientSecret });
  client.setCredentials(tokens);
  // 保存済みトークンに付いている許可（送る許可があるかの確かめに使う）
  client.grantedScopes = String(tokens.scope || '').split(' ').filter(Boolean);
  client.on('tokens', (t) => {
    const merged = { ...tokens, ...t };
    if (!t.refresh_token) merged.refresh_token = tokens.refresh_token;
    Object.assign(tokens, merged);
    try {
      writePrivateFile(TOKEN_PATH, JSON.stringify(merged, null, 2));
    } catch {
      // 書き戻せなくても動作は続ける（次回起動時に再取得される）
    }
  });
  return client;
}
