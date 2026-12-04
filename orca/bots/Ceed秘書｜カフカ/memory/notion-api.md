# Ceed の Notion を API で触るときのこつ（2026-12-04）

- 鍵：keychain `notion-token-ceed`、Notion-Version 2025-09-03
- 選択肢の名前は API で変えられない（id つきで送っても無視される）。日本語にするなら画面で
- 数式から関連先の欄（current.prop）は読めない。タスク側に数式（Done=1・やめた=空）→ プロジェクト側でロールアップ平均 → 数式で % にする
- empty(0) は true になる。件数の判定は prop("Tasks").length() で
- /v1/views：新しい埋め込み表は create_database.parent（page_id）＋ position {type: after_block, block_id}。同じ表にタブを足すときは database_id を渡す
- 欄の表示：PATCH /views/{id} configuration {type: table, properties: [{property_id, visible}]}（並びの順に出る）
- タイムライン：configuration {type: timeline, date_property_id, end_date_property_id}
- 看板：configuration {type: board, group_by: {type: select, property_id, sort: {type: manual}}}
- 管理表のページ：プロジェクト管理表 42bfbc8f-d0b7-813b-82bf-fd872a66a158、タスク管理表 42bfbc8f-d0b7-81f8-8666-f4f3993df29e
