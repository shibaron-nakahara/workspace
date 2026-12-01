# 開発環境の記録

## 役割分担（2026-12-01）

- Grok Bot
  - 自分で進める自動化（定期・見張り・連絡）
- Orca
  - パソコンを開いているときの開発と作業
  - 入口は「秘書｜ルフィ」。会社・アプリごとの担当ボットへ振り分ける
- 共通の台帳
  - GitHub：コードと PR
  - Notion：タスクと会社ごとの進み具合

## Orca のボットの形

- 秘書｜ルフィ：全社の開発と頼みの入口
- 担当ボット（名前は「担当｜キャラ」）
  - karte.tailor-pet係｜チョッパー：電子カルテ（tailor の apps/karte）
  - mypage.tailor-pet｜サンジ：マイページ・会員・申込（apps/mypage）
  - kpi.tailor-pet｜ナミ：VetCare の計算の管理（apps/kpi・apps/billing）
  - line.tailor-pet｜ジンベエ：LINE・リッチメニュー・配信（apps/line）
  - lp.tailor-pet｜ビビ：公開サイト・LP・ツールのページ
  - mirpet.TM｜ゾロ：みるペットのオンライン診療（お問い合わせと mirpet-app の開発）
  - mirpet.HQ｜ブルック：みるペット本部（経理・労務・人事・総務・先生の請求書）
- PR の進め方
  - 担当が作業役を立てて PR まで出す
  - checks が緑になったら「PR のリンク・dev で開く場所・何を押して何が見えれば OK か」を中原さんに渡す
  - 中原さんが dev で確かめて main にマージする
- 横断のクルー
  - フランキー：仕組み（CI・デプロイ・GitHub の設定）
  - ロビン：調べもの・記録
  - ウソップ：画面の確認

## リポジトリの置き場

- 個人：shibaron-nakahara/workspace（ここ）
- 各社 org
  - アプリのリポジトリ：アプリ開発
  - workspace リポジトリ：その会社のルール・定型業務
  - 例：mirpet-inc/tailor・mirpet-inc/mirpet-app・mirpet-inc/workspace、ais-vet/workspace、lives-vet/workspace、ceed-games/workspace、care-company/workspace、withtore/workspace
