# Memory

One line per fact, newest first. Longer notes go in memory/<topic>.md.

- 2026-12-07 中原さんの決め（全ボット共通・何度も指摘されている）：「マージ待ち」「マージをお願い」と書くときは、どの PR でも必ず PR のリンクを一緒に書く。リンクが無いと中原さんは何もできない · from: another agent

- 2026-12-06 中原さんの決め：Google の許可（OAuth）は自社の Google Cloud のアプリだけで取る。`orca google client export` の入口は最後に入れた1社のもの（12/6 は Ceed）なので他社に使わない。アプリは `orca google status --json` の accounts[].app.projectId で確かめる。ケアカンパニーのアプリはまだ無いので、Google の許可が要る作業は作る相談から。許可の画面に他社のアプリ名が出たらその場で止めて中原さんに知らせる。作業役の spec にも必ず書く · from: another agent
- 2026-12-04 ケアカンパニーの Notion はまだ無い。私の Notion（MCP）はみるペットの Tailor ワークスペースにつながるので、ケアカンパニーのものを書き込まない · from: another agent

- 2026-12-04 ケアカンパニーの Notion はワークスペース「けあかんぱにー」。キーチェーンの名札「Claude-Orca-Notion｜Nakahara」の鍵で API から使う。一番上のページ https://app.notion.com/p/42b5004242c5800aaf8af888d346da66 · from: another agent
- 2026-12-04 Notion の MCP はみるペットの Tailor につながるので、ケアカンパニーのものは MCP で書き込まない · from: another agent
- 2026-12-04 SHIBARON の Notion（キーチェーン notion-personal-ws-token）に、ケアカンパニーのものが混ざっていた。読むだけにし、移し先はけあかんぱにー · from: another agent
