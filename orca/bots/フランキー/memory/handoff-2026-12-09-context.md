# 引き継ぎ 2026-12-09（読み込みを軽くする件）

## 最初にすること
1. Items の「ボットの新しいチャットが最初から場所を食いすぎるのを全ボットまとめて直す」（item 473）を開く。
2. 前のチャットで、Agent の作業役（orca の作業役ではない）が裏で動いていた。チャットを替えたので、途中で止まった可能性がある。
3. 次の様子を確かめる。
   - ~/.claude/CLAUDE.md の大きさ（前は 20,134 バイト）
   - ~/.claude/personal-memory/INDEX.md があるか
   - 控えの ~/.claude/personal-memory/CLAUDE.md.bak-2026-12-09 があるか
4. 終わっていなければ、`orca orchestration worker-start --item 473` で作業役を立て直す。仕様は下に書く。

## 中原さんの決め（12/9）
- ①〜③全部進めてよい。
- 「個人の知識の一覧」も整理する。
- ナミ（bot-8）が自分で MEMORY.md を縮めた形（9,200→3,100字・原文は memory/rules-detail.md）をお手本にする。

## 作業役の仕様（要点）
1. ~/.claude/CLAUDE.md を縮める。
   - 末尾の「個人の知識の一覧」（約12KB）を personal-memory/INDEX.md へ移し、1行の案内だけ残す。
   - 重なっている所をまとめる。決まりは消さない。控えを先に取る。
2. ボットごとに claude.ai のつなぎ先（MCP）を切る。
   - 切り方（~/.claude.json の projects[path].disabledMcpServers など）は公式の情報で確かめる。
   - まずチョッパーで試す。残すのは Supabase・Notion・google-chat。
     - google-chat は 12/12 10:00 に久我先生の返事を読むので必ず残す（チョッパーの頼み）。
   - 測って減っていれば、ほかのボットにも広げる。迷うものは残す。
3. 使っていないプラグイン（cowork-plugin-management など）を外す。
4. 全ボットの MEMORY.md の大きさを一覧にする。各ボットのファイルは書き換えない。

## 終わったら
- チョッパーに「新しいチャットで減ったか」を確かめてもらう。
  - 引き継ぎの返事先は msg_44876c5b492a（返事は済み）。新しく知らせるなら handoff で送る。
- ルフィに結果を handoff で伝える。
