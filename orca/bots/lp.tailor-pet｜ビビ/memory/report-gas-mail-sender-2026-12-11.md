# 公式サイトから GAS 経由で飼い主さまに出るメールの調査（2026-12-11・読むだけ）

## まず結論
- 今も出ているのは「入会」と「パピー・キトン教室」の2つ
- どちらも @gmail.com ではなく @mirpet.co.jp の別名。ただし送っているのは中原さんの Google アカウント（GAS の実行ユーザー）
- 同意書の控えと問診票は、10/5 に止まっていて今は出ていない
- ⚠️ 移行先の tailor-pet.com は、公開 DNS にメール送信の記録が無い。先に確認が必要

## 入口ごと

### 1. ワクチン接種同意書の「控えをメールで受け取る」
- 今は出ていない
  - 呼び先の GAS（…/AKfycbxUA5t1P0…/exec）は 404（確認済み）
  - 4ページはご案内に差し替え済み。`vaccine-consent.js` はどのページからも読まれていない
- 参考：止める前の差出人（控えのコードで確認）
  - 既定は soleilpc_ebisu@mirpet.co.jp（Tailor の分も同じ。スクリプトの設定で上書きされていたかは未確認）
- やること：作り替え不要。残った JS と部品を消すだけ

### 2. 会員の入会申込（/apply・/soleil/apply）
- 呼ぶ先
  - 会員申込システム（standalone）1QrzBc…／デプロイ AKfycbzc9wQs…（版37）
  - 本番の切り替え値は `gas`（本番の窓口で確認）
- メール
  - 完了メール（契約書 PDF 添付）：入金の確認後
  - 受付メール：「その他」の支払いなど
- 差出人（コードと実際の送信済みメールで確認）
  - Tailor：clinic@mirpet.co.jp／「Tailor Vet Care」（名前と宛先アドレスはコードで確認）
  - Soleil：soleilpc_ebisu@mirpet.co.jp／「Soleil ペットクリニック」（実物でも確認）
  - 返信先は差出人と同じ。店舗へ BCC

### 3. パピー・キトン教室（puppy・kitten・puppy/next の3フォーム）
- 呼ぶ先
  - Edu｜申込 受け口 1Q-AZ2…／デプロイ AKfycbyk0k5R…（版13）
- メール
  - 入金後に1通「【Tailor Edu】お申し込みを受け付けました」
  - 契約書 PDF を添付し、本文でヒアリングのご案内
- 差出人（コードと実際の送信済みメールで確認）
  - support@mirpet.co.jp／「Tailor Edu（ラクトレ事務局）」
  - 返信先も support@。BCC なし

### 4. 問診票
- メールは返さない（画面に送信ボタンが無く、`submit` だけ。コードで確認）
- そもそも 10/5 に停止。今の事前問診はマイページの /intake で、旧 GAS は使わない

## 移し先で使える仕組み
- マイページ（`apps/mypage`）に Cloudflare Email Sending の送り口がもうある
  - `src/lib/mailer.ts`：添付・BCC・返信先・院ごとの差出人名に対応
  - 入会の受付・完了メールと、契約書 PDF 作りまで実装済み（`membershipJobs.ts`）
- 差出人の食い違い
  - 確認コード：no-reply@tailor-pet.com
  - 入会のメール：noreply@tailor-pet.com（ハイフン無し。`mailer.ts:176`）
  - Life Care サイト：noreply@（`apps/life/src/lib/mailer.ts:17`）
- 流用できないもの
  - カルテのメールは Gmail 経由。LINE のアプリには送り口なし

## ⚠️ 先に確認すること
- tailor-pet.com の権威 DNS に cf-bounce の MX・DKIM・_dmarc がどれも無い
- 本番の送信記録も0件
  - `mypage_mail_log`（確認コード）0件
  - `membership_job` の入会メール 0件
- つまり、本番で Cloudflare から送れた実績が無い。未登録の可能性が高い
- 見る場所：Cloudflare の Tailor Prod アカウント → Email の送信（Email Sending）→ tailor-pet.com が登録済みか
- 未登録だと、12/11 に入った確認コードのメールも届かないおそれ

## 移す案と順番
1. 送り口を使えるようにする
   - tailor-pet.com を Email Sending に登録し、中原さん宛ての試し送りで届くことを確認
2. 差出人を no-reply@tailor-pet.com にそろえる（入会と Life Care の2か所＋テスト）
3. 入会を Cloudflare へ切り替える（新しく作るものはほぼ無い）
   - 手順は `apps/website/CLAUDE.md` のとおり
   - 会費の朝の見張りの直し → dev で確認 → 本番の少額試験 → KV を `worker` に → 2週間後に GAS を停止
4. 教室を Cloudflare で作り直す（作る量が多い）
   - 申込の受け口と記録の表（Supabase）・料金表・会員判定・クーポン
   - 入金後の仕事（入会の `membership_job` と同じ型）
   - Edu の契約書 PDF のひな形（会計サービスには未実装）と「書類」への表示
   - 完了メール（マイページの送り口を流用）
   - 既存の計画：判断12個の回答待ち → 受け口 2/12 → 公開 3/26
5. 掃除：同意書・問診票の古い JS と部品を削除

## 中原さんに決めてほしいこと
1. アドレスは no-reply@（ハイフンあり）にそろえてよいか（おすすめ：そろえる）
2. 返信先は今の院のアドレスのままでよいか（おすすめ：そのまま。Tailor は clinic@）
3. 教室の差出人の名前
   - 院の名前にするか、「Tailor Edu」を残すか
4. 教室は作り直し完成まで今の GAS のままでよいか
   - おすすめ：そのまま。GAS からは tailor-pet.com を名乗れず、つなぎを作ると手戻りになる
5. 教室にも店舗への控え（BCC）を付けるか

## 調べ方と注意
- GAS は本番の版を読んだだけ（`mirpet-manual-automation` の鍵）。書き換え・デプロイ・試し送りはしていない
- 送信済みメールは差出人を見るために検索した。宛先は記録していない
- 作業場の `package-lock.json` に12行の削除が出ている（この調査では npm を動かしていない。触っていない）
