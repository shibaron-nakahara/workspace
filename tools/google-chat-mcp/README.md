# google-chat-mcp

Google Chat を読んで、中原さんが OK した文面だけを送る MCP サーバー。このパソコンの中だけで動く。

- 送ったメッセージは、中原さんのアカウントから送ったことになる

- 手順書（Google Cloud の準備・ログイン・Orca への足し方）：[`dev-env/google-chat.md`](../../dev-env/google-chat.md)
- 許可：3つだけ
  - `chat.spaces.readonly`：スペースの一覧と情報を読む
  - `chat.messages.readonly`：メッセージとリアクションを読む
  - `chat.messages.create`：メッセージを送る（2026-12-02 足した）
  - 編集・削除・スペースを作る許可は付けない。呼ぶのは GET と「メッセージを1通作る POST」だけ
- 送った記録：`~/.config/google-chat-mcp/sent.log`（1行1通：日時・スペース・本文の先頭40文字・メッセージの name）
- 鍵・トークン：`~/.config/google-chat-mcp/`（`client_secret.json`・`token.json`、どちらも 600）
  - 場所は環境変数 `GOOGLE_CHAT_MCP_DIR` で変えられる

## 使い方

```sh
npm install
npm run login   # 初回と、許可を足したとき。ブラウザで「許可」を押す
npm run check   # スペースの名前の一覧が出れば OK
node src/server.js  # MCP サーバー（stdio）
```

## 道具

- `list_spaces`（type・query・limit）
- `read_messages`（space・since・until・thread・limit・order）
- `get_message`（message）
- `get_reactions`（message・emoji）
- `send_message`（space・text・thread は任意・approved）
  - 送り先と本文を中原さんに見せて OK をもらってから呼ぶ（道具の説明文に書いてある）
  - `approved: true` が無いと動かない
  - 1回の呼び出しで1通だけ
  - space は `spaces/…` か表示名。表示名が複数に当たるときは送らずにエラー
  - thread を付けるとそのスレッドへの返信。スレッドが無いときは新しいスレッドにせず、送らずにエラー
  - 返すもの：送ったメッセージの name・開く URL・スペース名・本文の先頭
  - 送る許可がまだ無いトークンのときは、Google に何も送らずに「再ログインして」と返す

## 送る許可を足したあとの再ログイン（1回だけ）

- 手順は [`dev-env/google-chat.md`](../../dev-env/google-chat.md) の「送る許可を足したあとの再ログイン」
- やり直すまでは、読む道具はそのまま使え、`send_message` だけが断る

## 部品

- `@modelcontextprotocol/sdk`：MCP の公式の部品
- `google-auth-library`：Google の公式のログインの部品（トークンの自動更新もこれ）
- `zod`：道具の入力の形を決める（MCP の部品が使う）
- `googleapis`（全部入りの大きな部品）は使わず、Chat API を直接呼ぶ
