# Google の許可（OAuth）は自社のアプリだけで取る（2026-12-06 中原さんの決め・銀さん経由）

- `orca google client export` の入口は、この Mac で最後に入れた1社のアプリになる（12/6 時点は Ceed の「Orca Ceed」）。他社のアカウントやデータに使わない
- SHIBARON のアプリは Google Cloud の shibaron-automation。`orca google status --json` の accounts[].app.projectId で確かめる
- 許可の画面に他社のアプリ名が出たら、その場で止めて中原さんに知らせる
- 作業役を立てるときは、この決めを spec に必ず書く
