---
name: feedback-doc-pr-self-merge
description: 文書だけの PR は担当が緑を確かめて自分でマージしてよい（中原さんの決め 12/11）と、知識の書き方
metadata:
  type: feedback
---

- 文書だけの PR（AGENTS.md・CLAUDE.md・docs・knowledge・引き継ぎ）は、出した担当が checks の緑を確かめて main にマージしてよい。ぶつかったら取り込み直してから
- コード・本番のデータ・設定に触れる PR は今までどおり中原さんがマージ
- 知識の書き方：入口（AGENTS.md・CLAUDE.md）は短い索引だけ。中身は話ごとに別ファイル。同じことを2か所に書かずリンクにする。古い決めは消す。毎回全部読む形にしない

**Why:** Claude Duet への引き継ぎで知識を増やすが、読み込みの量を抑えたい（ルフィ経由の中原さんの決め 2026-12-11）
**How to apply:** SOUL の「マージはしない」の例外は文書だけの PR に限る。作業役の spec にもこの形を書く
