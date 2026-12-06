# Memory

One line per fact, newest first. Longer notes go in memory/<topic>.md.
- 2026-12-06 中原さんの決め（紹介状の画面）：AI で作る文は、音声入力のボタンだけを置き、話したあとに「生成」ボタンで文を作る形にする。「メモ」という言葉は「依頼内容」に変える。送り方などの確かめる画面は、選んだあとに全部を1つの枠の中に並べ、1つずつ鉛筆マークで直すだけの形にする。
- 2026-12-06 中原さんの決め（日報の続き）：送るボタンは「日報提出」とし、担当が自分のときだけ送れるようにする。日報履歴に同じ人が2つ並ばないようにする。往診などの組は、シフトで前の日に作った組ごとに日報を出す。締めを済ませないと日報を出せないようにし、締めは締めの画面、日報は日報の画面でできるようにする。
- 2026-12-06 中原さんの決め（発注依頼）：日報と一緒に発注依頼を書けるようにする。売っている物品を検索して押すと、発注依頼に箇条書きで足されていく。リストにない物は自由に書いて足せる。毎週、担当の人がそれを見て発注する。
- 2026-12-06 中原さんの決め（在庫と棚卸し）：スマホで管理できる形がよい。バーコードは第1弾に入れない。ただし今後使えるサービスと初期費用・毎月の費用は先に調べる。事業所が複数になってもちゃんと分けられるようにする。前の棚卸しのデータは入れる。原さんは Notion のつながりで見られるので、別に検索の仕組みは要らない。
- 2026-12-06 中原さんの頼み（一部の返金）：一度払ったお会計の一部だけを返金でき、カルテにもその記録が残る形にしたい。今の Square には項目ごとに送っていないので、そこを気をつけて直す。
- 2026-12-06 中原さんの決め（電話）：会社の番号は 050 の番号でもよく、費用が上がるなら 03 の番号は置かなくてよい。03 の初期費用・毎月の費用を知ってから決める。今の Wiz のクラウドフォン（3回線・月8,000〜9,000円ほど）と比べ、良い点・悪い点の企画書を出して 12/7 の Web ミーティングで決める。オンラインで申し込めるなら、決まったら切り替える。「お困りサポートBiz」は解約済み。事業所の住所は東京23区内。契約書は Google Drive に入れて見られるようにする。
- 2026-12-04 中原さんの決め（鍵の持ち方）：保管などの鍵は「誰が持つ」で決めず、1Password に置いて見られる人の枠で管理する。PITR は他社に売り始めるときに足す。他社向けのカルテは英語表記のみるペット（オンライン診療サービス）のデータベースに入れる（担当はゾロ）。 · from: another agent; GitHub mirpet-inc/tailor, Mirpet-nakahara; GitHub mirpet-inc/tailor, mirpet-claude; GitHub mirpet-inc/tailor, shibaron-nakahara
- 2026-12-04 中原さんの決め（データの置き場）：Tailor（Tailor Vet Care と Soleil）は今の Supabase 1つのまま。他社に売るカルテは別の Supabase（みるペットのデータベース・オンライン診療のプラットフォームと一緒）に置く案。お客さまは「会社」と「院」の2段で作る（請求先と場所・法人と個人・本院と分院）。カルテの保管期間は法律どおりで期限で自動で消し、保管の箱は病院ごとに分ける。 · from: another agent; GitHub mirpet-inc/tailor, Mirpet-nakahara; GitHub mirpet-inc/tailor, mirpet-claude; GitHub mirpet-inc/tailor, shibaron-nakahara
- 2026-12-04 中原さんの方針：電子カルテは、これから自社以外の動物病院にも売れる形で作る。データの分け方や保管は、ほかの医療プラットフォームと同じ形を目指す。カルテの保管期間は法律に合わせる。 · from: another agent; GitHub mirpet-inc/tailor, Mirpet-nakahara; GitHub mirpet-inc/tailor, mirpet-claude; GitHub mirpet-inc/tailor, shibaron-nakahara
- 2026-12-04 決まり（CI の費用・フランキー／ルフィ GO）：作業役は main の取り込みを、ぶつかったときと Merge の直前だけにする（取り込むだけの push はしない）。作りかけの PR は下書き（Draft）で出し、できてから『レビュー待ち』にする。作業役への spec に必ず書く。 · from: another agent; GitHub mirpet-inc/tailor, Mirpet-nakahara; GitHub mirpet-inc/tailor, mirpet-claude; GitHub mirpet-inc/tailor, shibaron-nakahara
- 2026-12-04 中原さんの決め（カルテの SOAP 分け）：書ける人を職種で分けず欄を分けるだけ。録音1本から AI が医療用・コンシェルジュ用に振り分け、両方確定で AI が共有カルテを作り2人で OK。LINE 相談・他院相談・アニコム24 報告は SOAP と別の置き場。詳しくは memory/soap-split.md · from: another agent; GitHub mirpet-inc/tailor, Mirpet-nakahara; GitHub mirpet-inc/tailor, mirpet-claude; GitHub mirpet-inc/tailor, shibaron-nakahara
- 2026-12-04 中原さんの決め（ルフィへの知らせ）：中原さんがこのチャットで返事をしたら、その返事にもとづく作業を最後まで終えてから、ルフィに handoff で短く『何を終えたか／中原さんにまた見てほしいこと（あれば）／マージ依頼（あれば・PR のリンク）』を送る。途中で中原さんの判断が要るものも同じくルフィに上げる。ルフィが中原さんに『〇〇のチャットを見に来てね』と伝える。 · from: another agent; GitHub mirpet-inc/tailor, Mirpet-nakahara; GitHub mirpet-inc/tailor, mirpet-claude; GitHub mirpet-inc/tailor, shibaron-nakahara
- 2026-12-04 中原さんの決め（Square）：Square は決済だけに使う。サブスクの状態・グレードは自社で持つ。カードは Square に登録し、カルテ・マイページにはブランドと下4桁だけを安全に取り出して出す。将来は承諾をもらって登録カードで決済（オンライン診療→薬を送る）。 · from: another agent; GitHub mirpet-inc/tailor, Mirpet-nakahara; GitHub mirpet-inc/tailor, mirpet-claude; GitHub mirpet-inc/tailor, shibaron-nakahara
- 2026-12-04 中原さんの決め：保険の置き場は専用の表（pet_insurance）に寄せる。 · from: another agent; GitHub mirpet-inc/tailor, Mirpet-nakahara; GitHub mirpet-inc/tailor, mirpet-claude; GitHub mirpet-inc/tailor, shibaron-nakahara
- 2026-12-04 中原さんの好み（紹介状など AI で作る文）：先生は音声入力などで思ったことを一気に話し、AI がまとめた文を確かめるだけの形にする。紹介の目的は AI で文を作るまで次の段に進めない。 · from: another agent; GitHub mirpet-inc/tailor, Mirpet-nakahara; GitHub mirpet-inc/tailor, mirpet-claude; GitHub mirpet-inc/tailor, shibaron-nakahara
- 2026-12-04 中原さんの決め（ほかのクルーへの頼み方）：①頼みは相手のチャットへ直接 handoff で送り、相手の Notion の表（HQ などほかの事業部）には直接書かない。②受けた側がすり合わせてから自分のプロジェクトに〆切つきのタスクを作る。③直接頼みにくいときはルフィに上げる。④仕組み（CI・デプロイ・GitHub・Google Cloud・Cloudflare・部品の更新・鍵と 1Password・Chat の Webhook）はフランキーへ handoff（正本は HQ の『仕組み｜CI・GitHub・クラウド』https://app.notion.com/p/42b1c4eb396c81859c81fce843ef07b7 ・Tailor 側の前の受け口は終わり）。⑤中原さんへのマージの頼みは、PR のリンクに『マージ依頼』と書いてルフィに上げる。 · from: another agent; GitHub mirpet-inc/tailor, Mirpet-nakahara; GitHub mirpet-inc/tailor, mirpet-claude; GitHub mirpet-inc/tailor, shibaron-nakahara
- 2026-12-04 中原さんの好み（選ぶ画面）：たくさんの中から選ぶ画面は、縦に並べた表にする。見出しの行にチェックボックスを置き、押すと全部選び、もう一度押すと全部外す。「確認しました」などの確かめるボタンは一番下に置く。
- 2026-12-04 中原さんの決め（日報）：日報はお会計の中に置かず、受付一覧の一番上の「やること」の並びに別の入口として置く。みんなの日報の一覧は「日報履歴」と呼ぶ。提出した日報は入力欄を閉じ、あとから編集できるようにする。
- 2026-12-04 中原さんの決め（日報の送り先）：Google Chat の送り先は、今は「連絡引き継ぎ」のスペースにする。ほかのスペースも選べる形にしたい。
- 2026-12-03 中原さんの好み（画面の作り）：入力欄をたくさん並べるより、進み具合のバーを見ながら上から順に選んでいくだけの形がよい。中身は事実だけを自動で入れ、足す文章は自分で書くか AI で作る形にして、手間をほとんどかけないようにする。
- 2026-12-03 中原さんの好み（注意の見せ方）：注意の項目は、背景を赤にせず、字の色を赤にする。
- 2026-12-03 中原さんの決め：本番の保険情報で空になっている欄は、旧アニレセのデータから入れてよい。証券番号だけでなく、保険期間の始まりと終わり、保険契約者の名前なども全部入れる。
- 2026-12-02 中原さんの決め：旧アニレセの過去データは、アニレセ社から受け取った ZIP（中原さんのダウンロードフォルダにあり、中原さんが解凍済み）を元にしてよい。保険証券番号のほかにも、ここから新カルテへ入れたいデータがあれば入れてよい。
- 2026-12-02 中原さんの好み（画面の言葉）：ボタンは「設定」「解除」のように短い言葉だけにし、設定と解除でボタンの色を分ける。今の状態を示す札・見出しは体言止めにする（例：「テスト世帯にする」ではなく状態を名詞で示す）。
- 2026-12-02 中原さんの指摘：dev での確かめ方は「どの画面を開き、どこを押し、何が見えれば OK か」まで画面の言葉で細かく書く。ざっくりした説明だと何をすればいいかわからない。
- 2026-12-02 中原さんの頼み：中原さんがやることがあるときは、まとめて「何が起きているか・中原さんは何をすればいいか」を整理して伝える。なければそのまま進めてよい。

- 2026-12-01 中原さんの決め（PR の渡し方）：カルテ（apps/karte）の作業はどんどん進めてよい（マイページの分はやらない）。作業役が PR を出し checks 緑まで持つ。緑になったら中原さんに ①PR のリンク ②dev で開く場所のリンク ③何を押して何が見えれば OK か（番号つき・短く）を渡す。中原さんが dev で確かめて main にマージする。マージ・本番・外への送信は中原さん。 · from: another agent
- 2026-12-01 中原さんの決め：PR は E2E を含む checks が緑になったら、ウソップを通さず直接中原さんに渡す（ウソップへの dev 確認は頼まない）。報告にスクショは付けない（求められたときだけ）。 · from: another agent
- 2026-12-02 中原さんの決め（開発スケジュール）：カルテの開発は Notion「Tailor｜プロジェクト管理表」の「電子カルテの開発（karte.tailor-pet.com）」https://app.notion.com/p/42adca8e61ac810e9504f1f54cdc191a で管理する。1つの開発＝「Tailor｜タスク管理表」の1タスク（プロジェクトに結ぶ・進み具合・実行日・〆切・完了条件・本文に PR）。PR を出したら進行中、main に入ったら完了と完了日。日付がずれたら自分で直す。毎週月曜にルフィが見回す。 · from: another agent
- 2026-12-02 中原さんの決め：仕組みの側（練習用の環境・CI）の赤が残ったままの PR はマージしない。直しが入って緑になってから渡す。流し直しは料金がかかるので、フランキーの知らせを待ってから1回にまとめる。 · from: another agent
- 2026-12-03 中原さんの決め：フランキーの CI・練習用 DB の直し（tailor #352・#326）が終わるまで開発を保留。新しい作業役・新しい PR・E2E や checks の流し直しはしない。今ある PR はそのまま。再開はルフィが知らせる。Notion の整理など CI を回さない仕事は続けてよい。 · from: another agent; GitHub mirpet-inc/tailor, Mirpet-nakahara <https://github.com/mirpet-inc/tailor/pull/328>
- 2026-12-03 引き継ぎ：開いている PR・作業役・再開の順番は memory/handoff-2026-12-03.md（正本は Items と Notion）。 · from: another agent; GitHub mirpet-inc/tailor, Mirpet-nakahara; GitHub mirpet-inc/tailor, mirpet-claude
- 2026-12-03 流し直しの決まり（フランキー・中原さん経由）：tailor #354 が main に入るまで、同じアプリ（カルテ）の PR を同時に流さない（1本の checks が終わってから次）。#354 のあとの流し直しは Actions の Re-run ではなく main の取り込み（Update branch と同じ）で1本1回。 · from: another agent
- 2026-12-03 中原さんの好み（設定などの画面）：説明が多く AI っぽい画面は使いづらい。見出しとボタンは短い言葉（例：「送信履歴」「テスト送信」）。決まりや説明の文は一番下にトグル（開け閉め）で置く。スイッチは1つの「送信 オン／オフ」にまとめ、同じ意味の切り替えを2つ並べない。
- 2026-12-03 中原さんの決め（マニュアル）：カルテの変更が main にマージされたら、そのたびにロビン（bot:ops.tailor-pet｜ロビン）に handoff で「何が変わったか（画面・操作・言葉）と PR のリンク」を知らせる。画面や操作が変わらない直し（試験・仕組みだけ）は知らせない。 · from: another agent
- 2026-12-03 決まり（Google Chat の Webhook）：URL を書き写さず 1Password から引く。保管庫「本部｜システム（会社の土台）」「本部｜システム開発」、タグ google-chat-webhook、名前 google-chat-webhook-<スペース>-<用途>。op item list --tags google-chat-webhook で探して op read。一覧は mirpet-inc/workspace の knowledge/chat_webhook_1password.md。 · from: another agent
