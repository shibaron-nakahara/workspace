# google-chat-mcp

Google Chat を読むだけの MCP サーバー。このパソコンの中だけで動く。

- 手順書（Google Cloud の準備・ログイン・Orca への足し方）：[`dev-env/google-chat.md`](../../dev-env/google-chat.md)
- 許可：`chat.spaces.readonly`・`chat.messages.readonly` だけ。GET しか呼ばない
- 鍵・トークン：`~/.config/google-chat-mcp/`（`client_secret.json`・`token.json`、どちらも 600）
  - 場所は環境変数 `GOOGLE_CHAT_MCP_DIR` で変えられる

## 使い方

```sh
npm install
npm run login   # 初回だけ。ブラウザで「許可」を押す
npm run check   # スペースの名前の一覧が出れば OK
node src/server.js  # MCP サーバー（stdio）
```

## 道具

- `list_spaces`（type・query・limit）
- `read_messages`（space・since・until・thread・limit・order）
- `get_message`（message）
- `get_reactions`（message・emoji）

## 部品

- `@modelcontextprotocol/sdk`：MCP の公式の部品
- `google-auth-library`：Google の公式のログインの部品（トークンの自動更新もこれ）
- `zod`：道具の入力の形を決める（MCP の部品が使う）
- `googleapis`（全部入りの大きな部品）は使わず、Chat API は GET を直接呼ぶ
