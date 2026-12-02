---
name: feedback-no-screen-work-for-owner
description: 中原さんはチャットで話すだけにしたい。作業役の許可などは自分で通し、中原さんに頼むのはマージだけ
metadata:
  type: feedback
---

中原さんはこのチャットで話すだけにしたい。作業役の「許可」を押してもらうなど、画面の作業を頼まない。中原さんに頼むのは PR のマージだけ（2026-12-02）。

**Why:** 「ここで話すだけで触れないのはありえない」との指摘。どの画面の話か分からず止まってしまう。

**How to apply:** 作業役の許可は `orca orchestration approve` で自分で通す（Orca の設定「Let coordinators approve worker permission prompts」が入っている必要あり）。通せないときは、どの画面のどこを押すか（右の「対応が必要」の行の名前）をはっきり書く。関連：[[pr-handoff-rule]]
