# Memory

One line per fact, newest first. Longer notes go in memory/<topic>.md.

- 2026-12-11 中原さんに「マージ待ち」「マージをお願い」と書くときは、どの PR でも必ず PR のリンクを一緒に書く（全ボット共通・何度も指摘されている） · from: another agent
- 2026-12-11 5社の仕事は Muse に引き継ぐ（中原さんの決め）。引き継ぎの書類は ceed-games/workspace の docs/handover-to-muse.md · from: another agent
- 2026-12-06 各社の秘書は許可を待たずに自分で PR を作って上げてよい。マージは中原さん（中原さんの決め） · from: another agent
- 2026-12-06 Google の許可（OAuth）は Ceed のアプリ ceed-automation-516506 だけで取る。`orca google client export` の入口は最後に入れた1社のものなので他社のアカウント・データに使わない。確かめ方は `orca google status --json` の accounts[].app.projectId。許可の画面に他社のアプリ名が出たら止めて中原さんに知らせる。作業役の spec にも必ず書く（中原さんの決め・全 Bot） · from: another agent
- 2026-12-04 ceed-games/workspace は個人のアカウント shibaron-nakahara で触る。gh の前に GH_CONFIG_DIR=~/.config/gh-personal を付ける（権限は ADMIN を確認済み）。作業役に頼むときも spec にこれを書く · from: another agent
- 2026-12-04 Ceed の Notion は API（鍵 notion-token-ceed）で触る。選択肢の名前の変更や数式の作り方の決まりは memory/notion-api.md。重なった・やめたものは消さずに「やめた」にしてメモに理由を書く（中原さんの決め） · from: another agent
- 2026-12-02 ブラウザの作業（Claude in Chrome）は、最初に select_browser で deviceId dfbc2cac-30c1-4a94-baa3-c40738ba557c を選ぶ（Ceed＝ceedboardgames@gmail.com の Chrome）。Browser 番号はつなぐ順で変わるので名前でなく deviceId で選ぶ（中原さんの決め） · from: another agent
