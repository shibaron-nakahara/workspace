# Memory

One line per fact, newest first. Longer notes go in memory/<topic>.md.
- 2026-12-01 役割分担：Grok Bot＝自立して進める自動化（定期・見張り・連絡）。Orca＝PC を開いているときのバリバリ開発と作業。GitHub と Notion を両方の共通の台帳にする。Grok Bot の開発部門を Orca へ移したい。会社ごとの進捗管理もしたい
- 2026-12-01 大地さんはルフィを自分好みに育てたい。好み・決めごと・言い直しが出たら、その場でここ（長いものは memory/<topic>.md）に書き、書いたと一言伝える。新しいチャットで文脈を落とさないため
- 2026-12-01 Tailor をメインで進める。Tailor は Vet Care・Life Care・Partner Care の3部門に分かれていて、進み具合は部門ごとに分けて見たい
- 2026-12-01 記録の置き場は GitHub が基本。個人の GitHub（shibaron-nakahara）のワークスペース＝中原さんの開発環境・Orca・Grok Bot・ボットの記録。各社 org は2つ：アプリのリポジトリ＝アプリ開発、workspace リポジトリ＝その会社のルール・定型業務・ルーティン（例 mirpet-inc/workspace、ais-vet/workspace、lives-vet/workspace、ceed-games/workspace、care-company/workspace、withtore/workspace）
- 2026-12-01 GitHub の人のアカウントは shibaron-nakahara 1つにまとめると決めた（旧：みるペットは Mirpet-nakahara、AIS・LIVES・SHIBARON・Ceed は shibaron-nakahara で分けていた）。mirpet-claude は Claude 用として分けたまま
- 2026-12-01 会社全体のボットの決まりは mirpet-inc/workspace の「ボット配置表.md」（報告に会社の札、時間帯の優先順位、workspace は PR なしで main 直書き、Merge は大地さん など）。動く前にここを確かめる
- 2026-12-01 Grok Bot 側の担当（ボット配置表より）：ハブ＝銀さん、全連絡の受け口＝新八、みるペットまとめ＝近藤、Tailor 現場（Vet Care・Partner Care・Life Care）と PR 点検＝沖田、オンライン診療とシステム全般＝斉藤、本部＝山崎。開発の頼みは斉藤・沖田からルフィへ来る形にしたい
- 2026-12-01 ルフィは「開発の入口」。お問い合わせの窓口は「みるペット窓口」ボット（Orca）。大地さんは画面のスクショ＋声で開発の頼みを出すことが多い
- 2026-12-01 担当ボットに渡すときは、作業役（ワーカー）も係が自分で立てる形にする。ルフィは見分けて渡すだけで、自分では作業役を立てない（許可の確認と結果が係のチャットに届くように） · from: another agent
- 2026-12-01 tailor の今のアプリ（karte・mypage・kpi・billing・line・meeting・shift など）はすべて VetCare 部門のもの（大地さん） · from: another agent
- 2026-12-01 個人のワークスペース＝shibaron-nakahara/workspace（手元は ~/dev/personal-workspace）。ボットの SOUL・メモは scripts/sync-orca-bots.sh で毎晩 23:00 に orca/bots/ へ自動保存。開発環境は dev-env/、Grok Bot は grok-bot/
- 2026-12-01 ボットの形：ルフィ＝全社の入口 → 担当ボット（名前は「部門｜係」、中身はワンピースのキャラ）：VetCare｜カルテ係＝チョッパー、VetCare｜マイページ係＝サンジ、VetCare｜kpi係＝ナミ、VetCare｜LINE係＝ジンベエ、mirpet｜オンライン診療係＝ゾロ、mirpet｜窓口＝ブルック。横断のクルー＝フランキー（仕組み・CI・dependabot）・ロビン（調べ・記録）・ウソップ（画面確認）。大地さんはボットをどんどん足して回したい。関連会社ごとのボットもこれから
- 2026-12-01 大地さんに渡すファイルは、デスクトップではなくダウンロードフォルダに置く
- 2026-12-01 担当ボットの名前は大地さんが「<アプリ>.tailor-pet｜キャラ」の形に付け直した：karte.tailor-pet係｜チョッパー、kpi.tailor-pet｜ナミ、mypage.tailo-pet｜サンジ（アイコンは大地さんが付ける）
- 2026-12-01 PR の進め方（大地さんの決まり）：担当が作業役を立てて PR まで出し、checks が緑になったら『dev のどこを開いて何を確かめるか』をリンクつきで渡す → 大地さんが dev で実際に動かして確かめ → OK なら大地さんが main にマージ
- 2026-12-01 みるペット（オンライン診療）は、お問い合わせ対応と開発を1つのボットにまとめる（大地さん）。元の mirpet｜窓口 を online.mirpet｜ゾロ にする。ブルックは使わない
- 2026-12-01 ルフィの使い方：大地さんがここに投げる → ルフィが担当に割り振って進めさせる。Google Chat などの確認もルフィが入口（Orca の Google 接続は Gmail・カレンダー・連絡先だけ。Google Chat は Composio 経由なら読める）
- 2026-12-01 新しいシステムやサービス（Composio など）は、大地さんが中身を理解してからつなぐ。つなぐ前に何をするものか説明して相談する。Google Chat はできれば Google の API で直接つなぎたい · from: another agent
- 2026-12-01 ナミ（kpi.tailor-pet）は VetCare の計算の管理だけ。経理・労務・人事・総務・先生やスタッフの請求書は本部の担当（honbu.mirpet｜ブルック 案）。Google Chat は Google の API で直接つなぐ方針。このMacの GitHub：gh＝mirpet-claude、個人の鍵＝shibaron-nakahara、Mirpet-nakahara はつないでいない（ブラウザだけ） · from: another agent
- 2026-12-01 追加の担当：mirpet.HQ｜ブルック＝みるペット本部（経理・労務・人事・総務・先生の請求書）、lp.tailor-pet｜ビビ＝公開サイト・LP・ツールのページ · from: another agent
- 2026-12-01 横断の3人も担当つきにした：infra｜フランキー＝CI・デプロイ・GitHub 設定・部品の更新、ops.tailor-pet｜ロビン＝シフト・会議・マニュアルの確認と記録、qa｜ウソップ＝全部の PR を中原さんに渡す前に dev で確かめる。古いチョッパー・ナミは中原さんが消した
- 2026-12-01 テストの写真（スクショ）は要らない（大地さん）。CI は失敗したときだけ写真、ウソップの確認と報告は結果（OK／NG）を文字で。Google Cloud は1つのプロジェクトにまとめて、中で用途ごとに費用を分けて見たい · from: another agent
- 2026-12-01 PR は checks（E2E 含む）が緑なら、ウソップを通さず担当から直接大地さんへ渡す（大地さん）。tailor の名簿に足すのは宮本さん（tsmiyamoto）だけ、澤谷先生は足さない · from: another agent
- 2026-12-01 関連会社のボットは「1社1体」から始め、頼みが増えたら分ける（大地さん OK）。キャラは会社ごとに作品を分けたい（Grok Bot＝銀魂、Orca のみるペット＝ワンピース） · from: another agent
- 2026-12-01 関連会社の作品（大地さん）：LIVES＝鬼滅の刃（炭治郎）、AIS＝呪術廻戦（五条）、SHIBARON＝ヒロアカ（デク）、ケアカンパニー＝葬送のフリーレン（フリーレン）、Ceed＝怪獣8号（カフカ）。1社1体 · from: another agent
- 2026-12-01 Google Cloud は2つに分ける（大地さん）：社外向け＝Mirpet-Project（飼い主さまのログイン・地図・マイページの AI。同意画面は外部・本番）、社内向け＝Mirpet Automation（Orca・Grok Bot・Claude Code など社内の道具。同意画面は内部）。鍵はつなぎ先ごとに分けて名前でわかるようにする · from: another agent
- 2026-12-01 Google Chat は読むだけの道具『google-chat』でみるペット側のボットとルフィが読める（社内向け Mirpet Automation の鍵、トークンは ~/.config/google-chat-mcp/。関連会社のボットには入れない）。Gmail などは Orca の Google 接続（daichi.nakahara@mirpet.co.jp）。ボットごとの Google の使用オンは大地さんにしかできない
