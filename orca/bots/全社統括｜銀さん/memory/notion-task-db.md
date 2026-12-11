---
name: notion-task-db
description: 5社の Notion タスク DB の data source ID と鍵の名前（タスクの見回りで読む）
metadata:
  type: reference
---

2026-12-10 に5社とも読めた。鍵はキーチェーンの項目名。API は Notion-Version 2025-09-03、`POST /v1/data_sources/<id>/query`。見回りでは読むだけ。

- AIS：`notion-token-ais`／`3ff5fb56-1548-8169-a4b1-000b8e33e81a`（Status・Due・Assignee・Name）
- LIVES：`notion-token-lives`／`40cf4d93-68bf-816d-bb46-000b1ce9851b`（同じ列）
- Ceed：`notion-token-ceed`／`3eefbc8f-d0b7-8146-8fe0-000b9fa220bc`（進み具合・〆切・担当・Name）
- SHIBARON：`notion-api-token`／`1dede66e-b958-814c-81c8-000befce27cb`（Status・Due・Assignee・Name）
- ケアカンパニー：`Claude-Orca-Notion｜Nakahara`／`42b50042-42c5-8166-8a27-000b4b065b74`（進み具合・〆切・担当・タイトル）

- 2026-12-11 18:50 Ceed の data source が 404。同じ日の 18 時台にタスク管理表のページが画面で編集されていた。次の見回りでも読めなければ、claude-ceed への共有と data source ID を確かめる
