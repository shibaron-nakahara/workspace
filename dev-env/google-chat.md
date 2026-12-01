# Google Chat を「読むだけ」でボットに読ませる

## これは何か

- Orca のボット（ルフィ・ブルックなど）が、中原さんの Google Chat のスペースを読めるようにする仕組み
  - 例：「システム改修依頼」「穂満さん×みるペット」
- 外の会社（Composio など）をはさまず、Google の API に直接つなぐ（2026-12-01 決定）
- 許可は読むだけ
  - `chat.spaces.readonly`：スペースの一覧と中身の情報
  - `chat.messages.readonly`：メッセージとリアクション（✅ など）
  - 書き込み・送信・削除の許可は付けない
- 動くのはこのパソコンの中だけ
  - プログラム：このリポジトリの `tools/google-chat-mcp/`
  - 鍵とトークン：`~/.config/google-chat-mcp/`（リポジトリには入れない）
- 読めるのは中原さんが参加しているスペースだけ（中原さんの目と同じ範囲）

## Google Cloud のプロジェクトをどうするか

- おすすめ：新しく専用のプロジェクトを作る
  - 名前の例：`mirpet-chat-reader`
  - 理由1：Chat API の「構成」（アプリの名前・アイコン）はプロジェクトに1つだけ。ほかの用途とまざらない
  - 理由2：要らなくなったら、プロジェクトごと消せば止まる
  - 理由3：同意の画面を「内部」にしたまま、ほかの設定に影響しない
- 今のプロジェクトを使う場合
  - このパソコンの gcloud の既定は `mirpet-manual-automation`
  - 同意の画面がすでに「内部」になっていれば、そのまま使ってもよい
  - 「外部」になっていたら、新しく作るほうにする

## 中原さんがやる手順（Google Cloud の画面）

会社のアカウント（mirpet.co.jp）でログインしてから進める。

### プロジェクトを作る

1. https://console.cloud.google.com/projectcreate を開く
2. 「プロジェクト名」に `mirpet-chat-reader` と入れる
3. 「組織」が `mirpet.co.jp` になっていることを確かめる
4. 「作成」を押す
5. 画面の上のプロジェクト名が `mirpet-chat-reader` になっていることを確かめる（以降ずっとこのプロジェクトで作業）

### Google Chat API を有効にする

1. https://console.cloud.google.com/apis/library/chat.googleapis.com を開く
2. 「有効にする」を押す

### Chat API の「構成」を入れる（読むだけでもここが要る）

1. https://console.cloud.google.com/apis/api/chat.googleapis.com/hangouts-chat を開く
   - 開けないとき：「API とサービス」→「有効な API とサービス」→「Google Chat API」→ 上のタブの「構成」
2. 「Google Workspace アドオンとしてこの Chat アプリを作成する」のチェックは外したままにする
3. 「アプリ名」に `Chat 読み取り` と入れる
4. 「アバターの URL」に次を貼る
   - `https://developers.google.com/chat/images/quickstart-app-avatar.png`
5. 「説明」に `Orca のボットが Chat を読むためのもの（読むだけ）` と入れる
6. 「インタラクティブ機能」はオフにする
   - オフにできない画面なら、オンのままでよい（読むだけの許可しか付けないので、送信はできない）
7. 「公開設定」があれば、自分だけ（中原さんのメールアドレス）にする
8. 「保存」を押す

### 同意の画面を「内部」にする

1. https://console.cloud.google.com/auth/overview を開く
2. 「開始」を押す（まだ一度も設定していないとき）
3. 「アプリ名」に `Chat 読み取り` と入れる
4. 「ユーザー サポートメール」に中原さんのメールアドレスを選ぶ
5. 「対象」で「内部」を選ぶ（会社の人だけが使える）
6. 「連絡先情報」に中原さんのメールアドレスを入れる
7. 同意して「作成」を押す
8. 「対象」のページで「内部」になっていることを確かめる

### OAuth クライアントを作って JSON を置く

1. https://console.cloud.google.com/auth/clients を開く
2. 「クライアントを作成」を押す
3. 「アプリケーションの種類」で「デスクトップ アプリ」を選ぶ
4. 「名前」に `google-chat-mcp` と入れる
5. 「作成」を押す
6. 出てきた画面で「JSON をダウンロード」を押す
   - 閉じてしまったとき：一覧の `google-chat-mcp` を開き、「クライアント シークレット」の横のダウンロードのボタン
7. ダウンロードした JSON（`client_secret_….json` という名前）を次の場所に置く
   1. Finder を開く
   2. キーボードで「command + shift + G」を押す
   3. `~/.config/google-chat-mcp` と入れて Enter（フォルダは用意済み）
   4. ダウンロードした JSON をこのフォルダへ移す
   5. 名前を `client_secret.json` に変える
8. ダウンロードのフォルダに同じ JSON が残っていたら消す（鍵なので置きっぱなしにしない）

### 初回のログイン（1回だけ）

1. Claude に「Google Chat のログインを始めて」と頼む
   - Claude が `npm run login` を動かし、ブラウザにログインの画面が開く
2. 会社のアカウント（mirpet.co.jp）を選ぶ
3. 「Chat 読み取り」が「スペースの表示」「メッセージの表示」を求める画面で「許可」を押す
   - ここに「送信」「削除」などが出ていたら押さずに止めて、Claude に伝える
4. 「ログインできました」と出たらタブを閉じる

## 止められているときの確かめ方（Workspace の管理画面）

上の手順で「管理者によってブロックされています」「アクセスがブロックされました」と出たときだけ見る。

1. https://admin.google.com を開く（管理者のアカウントで）
2. 「セキュリティ」→「アクセスとデータ管理」→「API の制御」を開く
3. 「内部アプリを信頼する」の設定を見る
   - 「ドメイン所有のアプリを信頼する」にチェックが入っていれば問題ない
   - 入っていなければ、チェックを入れて保存するか、次の手順で個別に許可する
4. 「Google サービスへのアクセスを管理」を開く
   - 「Google Chat」が「制限付き」になっていたら、「アプリのアクセス制御」で `google-chat-mcp` のクライアントを「信頼できる」にする
5. 「アプリ」→「Google Workspace」→「Google Chat」で、中原さんのアカウントの Chat がオンになっていることを確かめる

## ログインが終わったあと（Claude がやること）

1. 読めるかを確かめる
   - `cd ~/dev/personal-workspace/tools/google-chat-mcp && npm install && npm run check`
   - スペースの名前の一覧だけを出す（メッセージの中身は出さない）
2. ルフィとブルックに足す
   - `orca bot tools add "node /Users/nakadai/dev/personal-workspace/tools/google-chat-mcp/src/server.js" --name google-chat --bot "秘書｜ルフィ"`
   - `orca bot tools add "node /Users/nakadai/dev/personal-workspace/tools/google-chat-mcp/src/server.js" --name google-chat --bot "mirpet.HQ｜ブルック"`
   - Node の場所が見つからないと言われたら、`node` を `/usr/local/bin/node` にする
3. 足せたかを確かめる
   - `orca bot tools --bot "秘書｜ルフィ"` に `google-chat` が出る
4. ルフィに試しに頼む
   - 例：「システム改修依頼のスペースの、この1週間のメッセージを読んで、✅ が付いていないものを挙げて」

## ボットが使える道具

- `list_spaces`：スペースの一覧（名前でしぼれる）
- `read_messages`：スペースのメッセージを読む
  - 既定は新しい順に30件
  - 期間：`24h`・`7d`・`2026-12-01`（日付だけのときは日本時間）
  - スレッドでしぼれる
  - 各メッセージのリアクションの数も付く
- `get_message`：メッセージを1件読む
- `get_reactions`：リアクションをだれが付けたか込みで読む（`✅` だけ、などしぼれる）

## わかっている制限

- 送った人は `users/1234…` という番号で返る（名前は返らない）
  - 名前に直すには、別の許可（人の名簿を読む）が要る。必要になったら足す
- 読めるのは中原さんが参加しているスペースだけ
- ログインが切れたら（長く使わない・パスワード変更など）、「初回のログイン」をもう一度やる

## やめるとき

1. `orca bot tools rm google-chat --bot "秘書｜ルフィ"`（ブルックも同じ）
2. `~/.config/google-chat-mcp/` の中身を消す
3. https://myaccount.google.com/connections で「Chat 読み取り」のアクセスを削除する
4. 要らなければ Google Cloud のプロジェクトを削除する
