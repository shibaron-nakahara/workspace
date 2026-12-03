# AIS の請求まわりの決まり（2026-12-02 時点）

- 正本：ドライブ「AIS_請求マスタ」 15MMHU3sNunPCgEr2ggs6qeMM4TGgz1YsnnUSY_c9RJ0（共有ドライブ AIS｜事務局＞01｜経理＞共通）
  - タブ：登録病院（病院名・請求書の宛名・To・CC・メールの宛名・支払方法など1病院1行）／料金区分／変更履歴
  - 根拠は変更履歴にだけ書く。新しい病院は登録病院に1行足して master-check
- 道具と手順書：ais-vet/workspace の tools/ais_invoice.py・tools/ais_master.py、.claude/skills/ais-monthly-invoice/SKILL.md（手元 ~/clients/ais）
- Google は tools/google_api.py（AIS 専用・@ais-vet.co.jp 以外なら止まる）だけ。orca drive / gmail は別会社の Google につながることがある
- GitHub：この Mac の gh は会社アカウント。ais-vet は GH_CONFIG_DIR=~/.config/gh-personal で見る。マージは中原さんが shibaron-nakahara で
- メール送信・集金NET 入力は当面中原さん。2か月ほど回して問題なければ Slack の OK で自動に進む案
- 知らせの行き先は AIS の Slack（中原さんが作る予定）。できたら --offer slack
- 集金NET の取込履歴は利用月のフォルダ（11月分なら 2611）
- アプリ化：まず契約台帳と新しい病院の段取りを GAS＋clasp で GitHub に。画面はのちに Cloudflare Workers＋Access。アプリは workspace と別リポジトリ。Notion で仕様書を作って共有してから作る
- 終了月を過ぎた病院は自動で契約終了にせず「要確認」にして中原さんが決める

## みずほの WEB 帳票（2026-12-03）
- 置き場：共有ドライブ AIS 01｜経理＞第4期｜2607-2706＞<YYMM>＞05｜取引明細（YYMM は明細の対象月）
- 名前：<YYMM>_みずほ（AIS）_預金取引明細表.pdf ／ <YYMM>_みずほ（AIS）_振込・振替利用明細表.pdf
- 月はじめに掲載される帳票は前月分（12/01〜02 掲載＝2611）
- みずほ FB 手数料の取引明細は 03｜領収書 に <YYMMDD>_AIS_みずほFB手数料_3300_取引明細.pdf
