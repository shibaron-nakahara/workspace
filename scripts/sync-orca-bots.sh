#!/bin/bash
# Orca のボットの役目（SOUL.md）とメモ（MEMORY.md・memory/）を、このリポジトリの orca/bots/<ボット名>/ に写して保存する。
# 鍵や設定（bot.json など）は写さない。変わったときだけコミットして送る。
set -euo pipefail

REPO="$(cd "$(dirname "$0")/.." && pwd)"
SRC="$HOME/.orca/bots"
DEST="$REPO/orca/bots"

cd "$REPO"
git pull -q --rebase 2>/dev/null || true

rm -rf "$DEST"
mkdir -p "$DEST"

for dir in "$SRC"/*/; do
  [ -f "$dir/bot.json" ] || continue
  name="$(python3 -I -c 'import json,sys; print(json.load(open(sys.argv[1])).get("name",""))' "$dir/bot.json")"
  [ -n "$name" ] || name="$(basename "$dir")"
  safe="${name//\//_}"
  out="$DEST/$safe"
  mkdir -p "$out"
  for f in SOUL.md MEMORY.md; do
    [ -f "$dir/$f" ] && cp "$dir/$f" "$out/$f"
  done
  if [ -d "$dir/memory" ]; then
    rsync -a --exclude '.*' "$dir/memory/" "$out/memory/"
  fi
done

# 鍵らしい文字が入っていたら送らずに止める
if grep -rIlE '(ghp_|github_pat_|sk-[A-Za-z0-9]{20,}|xox[bap]-|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY)' "$DEST" >/dev/null 2>&1; then
  echo "鍵らしい文字が見つかったので送るのを止めた" >&2
  exit 1
fi

git add -A orca
if git diff --cached --quiet; then
  echo "変わったところはなし"
  exit 0
fi
git commit -q -m "Orca のボットの記録を保存（$(TZ=Asia/Tokyo date '+%Y-%m-%d %H:%M')）"
git push -q origin HEAD:main
echo "保存して送った"
