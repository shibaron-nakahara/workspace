// 初回ログイン：ブラウザで Google にログインして「許可」を押すと、
// このパソコンの ~/.config/google-chat-mcp/token.json にトークンを保存する。
// 使い方: cd tools/google-chat-mcp && npm run login
import http from 'node:http';
import crypto from 'node:crypto';
import { execFile } from 'node:child_process';
import { OAuth2Client } from 'google-auth-library';
import { SCOPES, TOKEN_PATH, readClientConfig, writePrivateFile } from './auth.js';

const { clientId, clientSecret } = readClientConfig();

const server = http.createServer();
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const redirectUri = `http://127.0.0.1:${server.address().port}/callback`;

const client = new OAuth2Client({ clientId, clientSecret, redirectUri });
const { codeVerifier, codeChallenge } = await client.generateCodeVerifierAsync();
const state = crypto.randomBytes(16).toString('hex');

const authUrl = client.generateAuthUrl({
  access_type: 'offline',
  prompt: 'consent',
  scope: SCOPES,
  state,
  code_challenge_method: 'S256',
  code_challenge: codeChallenge,
  hd: 'mirpet.co.jp',
});

const done = new Promise((resolve, reject) => {
  const timer = setTimeout(() => reject(new Error('5分たってもログインが終わらなかったので止めました。もう一度 npm run login してください。')), 5 * 60 * 1000);
  server.on('request', async (req, res) => {
    const url = new URL(req.url, redirectUri);
    if (url.pathname !== '/callback') {
      res.writeHead(404).end();
      return;
    }
    const send = (msg) => {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(`<!doctype html><meta charset="utf-8"><p style="font:16px sans-serif">${msg}</p>`);
    };
    try {
      if (url.searchParams.get('error')) throw new Error(`Google から断られました: ${url.searchParams.get('error')}`);
      if (url.searchParams.get('state') !== state) throw new Error('ログインの確認用の値が合いません。もう一度やり直してください。');
      const code = url.searchParams.get('code');
      const { tokens } = await client.getToken({ code, codeVerifier, redirect_uri: redirectUri });
      if (!tokens.refresh_token) throw new Error('長く使える鍵（refresh token）が返ってきませんでした。もう一度やり直してください。');
      const granted = (tokens.scope || '').split(' ');
      const extra = granted.filter((s) => s.includes('/auth/chat') && !SCOPES.includes(s));
      if (extra.length) throw new Error(`決めた以外の許可が付いています: ${extra.join(', ')}`);
      const missing = SCOPES.filter((s) => !granted.includes(s));
      if (missing.length) console.log(`注意：次の許可が付いていません（その道具は使えません）: ${missing.join(', ')}`);
      writePrivateFile(TOKEN_PATH, JSON.stringify(tokens, null, 2));
      send('ログインできました。このタブは閉じてかまいません。');
      clearTimeout(timer);
      resolve();
    } catch (e) {
      send(`うまくいきませんでした：${e.message}`);
      clearTimeout(timer);
      reject(e);
    }
  });
});

console.log('ブラウザで Google のログイン画面を開きます。会社のアカウント（mirpet.co.jp）で「許可」を押してください。');
console.log('開かないときは、次の URL をブラウザに貼ってください:\n' + authUrl + '\n');
execFile('open', [authUrl], () => {});

try {
  await done;
  console.log(`保存しました: ${TOKEN_PATH}（中身は表示しません）`);
  console.log('確かめるには: npm run check');
  process.exitCode = 0;
} catch (e) {
  console.error(e.message);
  process.exitCode = 1;
} finally {
  server.close();
}
