# Google のつなぎ方の記録
- 2026-12-01 Google Cloud は2つに分ける（大地さん）：社外向け＝Mirpet-Project（飼い主さまのログイン・地図・マイページの AI。同意画面は外部・本番）、社内向け＝Mirpet Automation（Orca・Grok Bot・Claude Code など社内の道具。同意画面は内部）。鍵はつなぎ先ごとに分けて名前でわかるようにする · from: another agent
- 2026-12-01 Google Chat は読むだけの道具『google-chat』でみるペット側のボットとルフィが読める（社内向け Mirpet Automation の鍵、トークンは ~/.config/google-chat-mcp/。関連会社のボットには入れない）。Gmail などは Orca の Google 接続（daichi.nakahara@mirpet.co.jp）。ボットごとの Google の使用オンは大地さんにしかできない
- 2026-12-01 Google の使用オン（大地さんが実行）：ルフィとみるペット側11体は『このパソコンの全アカウント』を使える設定。関連会社の Google アカウントを足すときは、みるペット側を --accounts daichi.nakahara@mirpet.co.jp に絞り、各社のボットはその会社のアカウントだけにする（大地さんが実行する .command ファイルを Downloads に用意する形）
- 2026-12-02 各社の Google は会社のアドレスでつなぐ（大地さん）：AIS＝nakahara@ais-vet.co.jp、SHIBARON＝d.nakahara@shibaron.com、LIVES＝t.saito@lives.or.jp（一般社団法人）と t.saito@lives-v.co.jp（株式会社）、Ceed＝ceedboardgames@gmail.com（個人の Gmail。前に borad と書いていたのは打ち間違いと大地さん）、ケアカンパニーはまだアドレスなし。会社ごとにその会社の Google に入口と鍵を作る
- 2026-12-02 ボットから orca google status を見ると、そのボットが使ってよいアカウントしか出ない。全部のつながりは中原さんのターミナルで見る（Ceed がつながっていないと読み違えた教訓）
- 2026-12-03 Google Chat の Webhook は 1Password（タグ google-chat-webhook、名前 google-chat-webhook-<スペース>-<用途>）にそろえた。URL を書き写さず op item list --tags google-chat-webhook → op read で引く（フランキー） · from: another agent
- 2026-12-03 Google Cloud の整理はフランキーが進めるが、フランキーのチャットからは中原さんに何も届いていなかった。報告はルフィがこのチャットでまとめて伝える（大地さん）
