# Claude Duet への引き継ぎの材料（12/11 クルーから届いた分の要点）

## ブルック（本部）
- 受け持ち：本部（経理・労務・人事・総務・業務委託の請求書の受け取り）。workspace リポジトリ。HQ の「本部｜プロジェクト管理表」。開発は Tailor 側「本部の業務の仕組み」https://app.notion.com/p/42adca8e61ac81f1be99ddf293481dc8
- MF は Chrome の Browser 3（会社のアカウント）。パスワードは入れない
- 定期の仕事なし。1回だけの待ち：12/14 ウソップの請求書受付アプリの確認／オールシエンシアの契約書メール（〆12/24）
- 判断待ち8つ（年末調整・申請書フォーム・望月先生の1月10時間勤務・議事録の1行・山岸さんのひな形・澤谷先生の振替・支払調書・けあかんぱにー11月請求書）

## ウソップ（life）
- 受け持ち：mirpet-inc/tailor apps/life（スタッフアプリ・Edu・Salon・名簿・業務委託の請求書）。Notion「lifeアプリ開発・改修」、予定表 https://app.notion.com/p/423dca8e61ac81c1a4f7e775094e6917
- 今：#334 マージ可 → #335 → 単価・割合の表の入力画面 → 段階4 → 段階5
- 定期なし。マージで起きる待ち2つ（Duet では手で）
- 判断待ち：Edu の申込の決め12個 https://app.notion.com/p/42cdca8e61ac818cab75f840be402056 ／サロンの申込の受け場所／請求書の本番設定（単価・割合・MF 読み取りアドレス）

## コビー（Notion のタスク・議事録）
- コードなし。Tailor・本部・mirpet のタスク管理と、会議・議事録・Plaud
- 入口：DB｜ダッシュボード https://app.notion.com/p/DB-3c6dca8e61ac80689e5dc73b69cf39fb ／一人ひとりのページ https://app.notion.com/p/42bdca8e61ac81ccadb4c9ae1a21547f ／中原｜毎日の確認 Tailor https://app.notion.com/p/432dca8e61ac814d80c3cbef816a0e54 ・本部 https://app.notion.com/p/4321c4eb396c814ba8f0f11c395959f6 ・mirpet https://app.notion.com/p/43279df005dd8199a20edcecdbac9b59
- 定期：平日9:00 Notion タスクの見回り／Meet 議事録メールで取り込み／Plaud 仕分け（止めている）。手順 skills/meeting-minutes/SKILL.md → workspace に移す
- Orca にしかない：automations、Notion の鍵（キーチェーン notion-*-ws-token）、plaud/handled.md・backups/
- 判断待ち：Edu 12個、一言タスク28件の行き先、完了日の自動入力の設定、マニュアル下書き（12/15）、古い個人ページを消すか・宮本さんを担当者に、提携先の営業管理アプリ

## ビビ（公式サイト・LP）
- 受け持ち：tailor-pet.com・ツール（フード計算など）・LP（/salon）・入会フォーム・現場の案内・性格診断。tailor の apps/website。Notion https://app.notion.com/p/423dca8e61ac8193a696d9ff88f7bf8c
- 今：知識を apps/website の文書へ（Draft PR 作成中）／BCS の呼び名をカルテの部品にそろえる（Draft PR 作成中）／入会の申込を GAS→Cloudflare（返事待ちで止め）／/salon の料金表（ヤマト待ち）
- 定期なし。1回だけ：2027-01-16 10:00 /salon の料金の中身の確かめ
- 判断待ち：BCS の呼び名をそろえるか／入会の申込の切り替え（会費の朝の見張りの直しに進めてよいか・申込のスプレッドシートを見ている人がいるか）
- 開いている PR なし

## サンジ（マイページ）
- 受け持ち：my.tailor-pet.com、tailor の apps/mypage（決済ハブ・会費の見張りの一部も）。Notion https://app.notion.com/p/42adca8e61ac81d5ba96f7e0a487449e
- 開いている PR は0（#508・#509 はジンベエの作業役の PR）
- 今：更新の流れの直し（案が中原さんの OK 待ち。12/18 までに更新画面の「毎月」を隠す急ぎ）／Square 月払い→毎月20日の引き落とし（#476 済・LINE は中原さんが送る）
- 定期なし
- 判断待ち9つ（更新の流れ・齊木さま・区分を下げた精算の取り消しボタン・カードの形・確認コードの差出人・BCS 73件・退職スタッフの子・Chat 通知・月払い切り替えの LINE）

## ナミ（kpi・billing）
- 受け持ち：tailor の apps/kpi・apps/billing（VetCare の計算まわり）。Notion「経営ダッシュボード開発」https://app.notion.com/p/42adca8e61ac81fba814c3404cf331fd（子：予実管理・アニコム・獣医師ごとの数字）
- 今：#495 メニュー3列、#496 11/3 の付け直し（チョッパー作）。どちらもマージ可
- 定期なし。作業場29か所：未 push 0
- 判断待ち8つ（#495・#496 マージ／11/19 世帯0000036 の確認／仕入明細書のメール箱と Google の鍵／SESAME／MF 会計 API キー〆12/19／MF 人事 API／予実管理のモックとおすすめ7つ／アニコムの月締め）
- Orca にしかない：予実管理のモック（中原さんの Mac の Documents/kpi-yojitsu-mock）

## ジンベエ（LINE）
- 受け持ち：line.tailor-pet.com（受信箱・リッチメニュー・配信）、tailor の apps/line（mypage・website の予約・emr の LINE まわりも）。Notion 本体 https://app.notion.com/p/42bdca8e61ac8193a351c9427debd3cc ／自動配信 https://app.notion.com/p/423dca8e61ac8114b141d37bc826aa25 ／判断待ち https://app.notion.com/p/432dca8e61ac8162bdc9cda1119efe13
- 今：#508（予防の時期）・#509（スタッフの子の上限なし・4人が40%引きに）緑／LINE の「混合ワクチン（半額）」を外す作業中／Base44→自社の本番切り替えは UI/UX の最終確認待ち
- 定期なし。1回だけ：2027-01-15 Soleil の登録し直しの代表の GO
- 判断待ち：#508・#509、判断待ちページの3つ、本番切り替え、Soleil、定着と Base44 解約、自動配信16件
- ウソップの知識の PR：https://github.com/mirpet-inc/tailor/pull/511（docs/life-site/AGENTS.md ほか・緑）
- コビーの知識の PR：https://github.com/mirpet-inc/workspace/pull/21（knowledge/notion/・.claude/skills/meeting-minutes/・引き継ぎ/コビー.md）。AGENTS.md 3章（タスクの正本）が古い表のまま→中原さんに直してよいか聞く

## ロビン（シフト・会議のコード・マニュアル）
- 受け持ち：apps/shift・apps/meeting・apps/manual-check、Notion の Vet Care／Life Care マニュアル。shift https://app.notion.com/p/423dca8e61ac81e597c8d407106b51c4 ／枠 https://app.notion.com/p/423dca8e61ac81d18f8fcb0f83094c03 ／マニュアル https://app.notion.com/p/431dca8e61ac819e89a3d3857a9e142c
- 知識の PR #517。#500→#501 取り込み中
- 定期：毎日16:00 マニュアルの確認係／18時 Google Chat「マニュアル」へ知らせ（手順 apps/manual-check/AGENTS.md）
- 事業の決め（アプリの文書に入れていない→README に入れる）：会員の区分はメイン・サブ・コアの3つ／体験入会の半額は終わり／BCS の式／予約は LINE だけ／紹介状に押印
- 判断待ち：マニュアル40件・dev に Google ログイン（請求書 PDF の写真）・シグニ薬局の写真に会員番号・スタッフの子と月払いのマニュアル3点・半額の古い文2つ・小さな決め2つ・Tailor Animal Clinic の立ち上げ計画・LINE の外からの予約のログイン・枠のタスク4件を閉じるか

## ゾロ（オンライン診療）
- 受け持ち：mirpet-app（新）と mirpet.co.jp のお問い合わせ。旧 Laravel は /Users/nakadai/dev/mirpet（読むだけ）。決まり：mirpet-app の AGENTS.md と docs/working-rules.md（#151）
- Notion：アプリの開発 https://app.notion.com/p/42b79df005dd8150bb37c460f5713423 ／お客さま対応 https://app.notion.com/p/42b79df005dd819cacf6e4185ebb746d ／サイトリニューアル https://app.notion.com/p/mirpet-co-jp-42b79df005dd8102b4f9fd0fc82be6cb
- 今：12/19 夜に作り直し版へ切り替え（GMO は 12/23 解約）。本番の鍵と設定の一覧は docs/cutover.md、12/12〜14 練習、旧サーバーのファイル取り出しはフランキー
- 定期：12/16 10:00 病院さまへの振込のリマインド（1回だけ・20日が休みなら前の営業日）
- 判断待ち6つ：旧で消えた飼い主さまのデータ・同じメールでパスワード違い・運営宛てのアドレス（おすすめ support@）・特商法の料金・動作環境のリンク・本改修の目標日 2027/1/29
- 移るのは 12/19 の切り替えのあとがおすすめ

## チョッパー（カルテ）
- 受け持ち：tailor の apps/karte（billing のカルテ部分・db の関数と記録書も）。決まりは apps/karte/AGENTS.md（#519）
- Notion：karte 開発 https://app.notion.com/p/42adca8e61ac810e9504f1f54cdc191a ／予防歴 https://app.notion.com/p/423dca8e61ac81649cedff345aa45be9 ／過去カルテ https://app.notion.com/p/423dca8e61ac818ba23dc5372624d2bb ／日締めと日報 https://app.notion.com/p/42bdca8e61ac813d91efc0e1dfa8e573 ／権限 https://app.notion.com/p/42bdca8e61ac81b683a0ff7062179163 ／在庫と発注 https://app.notion.com/p/423dca8e61ac815ab596fb5877064c2a ／電話とカルテ https://app.notion.com/p/42cdca8e61ac81e68b4ef9be698ef935 ／看護師と獣医師の役割 https://app.notion.com/p/42bdca8e61ac812382a0fea021d65f99
- 定期なし。1回だけ：12/12 10:00 久我先生のカルテの困りごと（Google Chat に届いたか見て、届いていれば調べる）
- 判断待ち：期間切れで無料回数を押せないように直すか／紹介状の代官山の注意書き「ワクチン半額の対象外」を消すか／11/19 世帯0000036／予約とカルテのつながりの再発防止4案／久我先生の困りごと2つ

## フランキー（仕組み）
- 受け持ち：tailor・mirpet-app の GitHub Actions・デプロイ・GitHub の設定・Dependabot・Google Cloud・Cloudflare・Google Chat の通知。Merge・承認・本番反映・設定変更は中原さん
- Notion（本部）：受け口 https://app.notion.com/p/42b1c4eb396c81859c81fce843ef07b7 ／全社開発基盤 https://app.notion.com/p/4251c4eb396c8193862ac50614132067 ／コスト https://app.notion.com/p/42a1c4eb396c812b920bf7840c2d0e91 ／アカウントと鍵 https://app.notion.com/p/4251c4eb396c81b5b819c47c752ed1e5
- 知識の PR：tailor #516・mirpet-app #152・workspace #22（#516 は #517 と docs/README.md、#22 は #23 と knowledge/MEMORY.md がぶつかる）
- 定期：平日8:30 開いた PR の朝の見回り／平日9:00 受け口のタスク／平日10・13・16時 CI のむだの見張り／月曜8:00 作業場の部品の片づけ／毎日2:30 Claude とボットのメモの保存（~/dev/claude-bots-backup）。1回きり：12/17 3.5 Flash の費用・Google Cloud の古い鍵、2027-01-04 カルテ保管の箱のロック、2027-11-15 Supabase CI 鍵
- 今：カルテの長期保管（〆12/25）・GMO→Cloudflare（12/19 切り替え、12/23 解約）・Node の版固定（mirpet-app #140 残り）
- 判断待ち17件（マージのしかた・宮本さんの権限・workspace も PR 必須にするか など）
- Orca にしかない：この Mac のキーチェーン・1Password・mise・バックアップの仕組み
