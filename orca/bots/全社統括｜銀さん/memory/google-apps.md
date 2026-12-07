# 各社の Google の自社アプリ（Google Cloud の OAuth クライアント）

2026-12-06 に `orca google status --json` で確かめた。どのアカウントも自社のアプリで許可が取れている。

- みるペット（daichi.nakahara@mirpet.co.jp）：mirpet-manual-automation
- AIS（nakahara@ais-vet.co.jp）：ais-automation-516500
- SHIBARON（d.nakahara@shibaron.com）：shibaron-automation
- LIVES 社団（t.saito@lives.or.jp）：lives-automation
- LIVES 株式会社（t.saito@lives-v.co.jp）：lives-kk-automation
- Ceed（ceedboardgames@gmail.com）：ceed-automation-516506
- ケアカンパニー：まだ無い（会社のアドレスがまだ）

決め（2026-12-06 中原さん）
- Google の許可は、自分の会社の Google Cloud のアプリだけで取る
- `orca google client export` で出る「この Mac の入口」は、最後に入れた1社のもの（12/6 時点は Ceed）。他社のデータに使わない
- 自社のアプリが分からないときは `orca google status --json` の accounts[].app.projectId で確かめる
