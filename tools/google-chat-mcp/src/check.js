// ログインのあとの確かめ：スペースの数と名前だけを表示する（メッセージの中身は出さない）。
// 使い方: cd tools/google-chat-mcp && npm run check
import { loadAuthorizedClient } from './auth.js';
import { ChatReader } from './chat.js';

try {
  const reader = new ChatReader(loadAuthorizedClient());
  const spaces = await reader.listSpaces({ type: 'SPACE', limit: 1000 });
  console.log(`読めました。名前つきスペースが ${spaces.length} 個あります。`);
  for (const s of spaces.slice(0, 20)) console.log(`- ${s.displayName}`);
  if (spaces.length > 20) console.log('…');
} catch (e) {
  console.error(e.message);
  process.exitCode = 1;
}
