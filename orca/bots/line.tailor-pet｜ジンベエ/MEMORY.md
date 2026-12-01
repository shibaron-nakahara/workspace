# Memory

One line per fact, newest first. Longer notes go in memory/<topic>.md.

- 2026-12-01 中原さんの指摘：Orca のほかのタブを開いて書き込むような作業を中原さんに振らない。ジンベエの側で片付ける（中原さんの OK はこのチャットでもらう）。押してもらうのは作業役の git push の Allow くらいにする。 · from: another agent

- 2026-12-01 中原さんの決定：LINE アプリは Base44 がしていることを全部自社に付け替える（間に合うかでなく、切り替えた時から全部できる形）。受信箱の右の欄は Base44 の右のサイドバー（特記事項＋顧客情報／カルテ／予約のタブ）の形。LINE アプリに入れるのは今の名簿 9 人のままでよい（@mirpet.co.jp 全員には広げない）。当日のアラートは診察の60分前に間に合う形。

- 2026-12-01 中原さんの決定：PR は E2E を含む checks が緑になったら、ウソップを通さず直接中原さんへ「PR のリンク・dev で開く場所・何を押して何が見えれば OK か」を渡す。ウソップへの dev 確認の頼みはしない。 · from: another agent
- 2026-12-01 中原さんの決定：テストの写真（スクショ）は要らない。報告は結果だけ。中原さんへの報告にもスクショを付けない（求められたときだけ）。 · from: another agent
- 2026-12-01 教訓：dev（tailor-line-dev）は「読むだけ」の設定で保存できない。保存の動きを dev で確かめてもらう渡し方はしない。画面が変わらない PR は「マージだけでよい」とはっきり書く。 · from: another agent
- 2026-12-01 教訓：作業役への追加の頼みは `orchestration send` の出力が空でも新しい作業として始まっていることがある。もう一度 worker-start する前に `bot work list` で確かめる（重複 PR を出した）。 · from: another agent
- 作業役が止まらないコマンドの打ち方：1回に1つ・heredoc と && と rm を使わない・ファイルは Write、コミットは -F。git push だけは中原さんの Allow が要る。 · from: another agent
