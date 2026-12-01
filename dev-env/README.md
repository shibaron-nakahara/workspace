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
- 担当ボット（名前は「部門｜係」、中身はワンピースのキャラ）
  - VetCare｜カルテ係（チョッパー）：tailor の apps/karte
  - VetCare｜マイページ係（サンジ）：tailor の apps/mypage
  - VetCare｜kpi係（ナミ）：tailor の apps/kpi・apps/billing
- 窓口
  - みるペット窓口：みるペットのオンライン診療へのお問い合わせ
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
