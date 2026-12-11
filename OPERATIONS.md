# 運用・公開前確認

本書、AGENTS.md、SPEC.md、HANDOVER.md、tests/、.github/、deployment/ は非公開。リポジトリ全体を Web ルートにコピーしない。

## 設定

`site-config.js` を編集する。設定は公開ファイルなので個人情報・内部メモ・認証情報を入れない。

臨時休業例（例示のみ。実際の設定は空）：
```js
exceptions: {
    '2027-03-15': { state: 'closed', reason: '設備点検のため' },
    '2027-03-09': { state: 'open', reason: '臨時営業' }
}
```
未来・当日の臨時休業は全ページ上部に表示。過去日は表示しない。年末年始と臨時営業が競合する場合は確認中にする。

お知らせ例：
```js
notices: [{
    visible: true,
    start: '2027-03-01',
    end: '2027-03-31',
    title: '春のご案内',
    body: '掲載本文',
    link: 'https://hitisou-yuen.com/bbq',
    importance: 'normal'
}]
```
通常は `normal`（トップのみ）、重要は `important`（全ページ）。開始・終了日を含むJST判定。表示中も1分ごとに更新。HTMLは文字として表示し、リンクはHTTP(S)のみ許可。

祝日は内閣府 https://www8.cao.go.jp/chosei/shukujitsu/gaiyou.html の2026・2027年一覧を2026-12-11に確認。毎年2月の翌年分公表後に `holidays` と `holidayVerifiedOn` を更新し、ルールテストを実行する。未収録年は営業日を推測せず「確認中」としてWEB予約を止める。連続祝日と振替が競合する日も確認中。

## ローカル検証

リポジトリ直下で `node tests/rules.cjs` と各JSの `node --check` を実行。
`python3 tests/audit.py /tmp/site-audit.json --live --all-media` は公開サイトを読み取り、SHA-256と参照を検証する。書込みなし。
`python3 -m http.server 3017 --bind 127.0.0.1` の起動後、`http://127.0.0.1:3017/tests/browser-harness.html` で実ブラウザ統合テスト。LINEを開く関数は置換され、実送信しない。
Playwrightが使用可能な環境では `node tests/browser.cjs` も実行できる（本環境はブラウザ起動制約により未完走）。
本番の拡張子なしURLはXserverの既存rewrite依存。Python簡易サーバーでは `.html` を指定する。

## 公開前の停止条件

1. `deployment/public-files.json` は公開候補の明示リスト。ブロッカーが残っている間は公開不可。内部文書、テスト、workflow、.DS_Store、GitHubだけの旧画像は対象外。既存本番ファイルの削除を意味しない。
2. `images/story.jpeg` は参照があるが公開サイトでは404。リポジトリには残す。再公開または差し替えは所有者の判断が必要。
3. 料金表示の不一致、犬超過分の初頭料金、連続祝日の営業競合を報告して解消する。
4. 所有者による明示承認まではmainへのマージ・push、Xserver書込み、デプロイ、Cron有効化を行わない。

## 承認後に必要なサーバー確認・復元計画（今回は未実施）

国外SSH制限ONを維持し、所有者の許可された接続からサーバー側で確認する。現在のCronは再確認できていないため、まずOFFと実行ジョブの不存在を確認する。
`$HOME/github-deploy/hitisou_deploy.py` の内容と実際のpull先、mainのSHA、Webルート、管理マニフェストを確認する。`--check` は過去にバックアップ作成を伴った記録があるため、今回は実行していない。内容を確認し、Xserver書込み承認後のみ実施する。

バックアップは公開ルート外の `$HOME/.github-site-backups` に当日の新規世代を作成し、対象リスト、SHA-256、所有者・権限、更新前の公開ファイルを記録する。旧WordPress `old_site` は除外し触らない。gzipとtar一覧、チェックサム、隔離ディレクトリへの復元で検証し、空き容量を確認する。2026-12-10のバックアップを現在状態の代用にしない。

承認されたSHAと公開リストだけを同期し、ドキュメント・テストのURLが公開されないこと、CSS/JSの追加2ファイルが200で取得できること、主要ページ・予約入力を確認する。削除を伴う全面同期をしない。
不具合時はCronを停止したまま、更新前の管理ファイルだけを検証済みバックアップから復元する。今回追加した公開ファイルは記録と照合して個別に戻し、管理対象外と旧WordPressは変更しない。復元後SHA-256と主要URLを再検証する。
Cronの10分間隔設定は別途承認後。ロックによる多重実行防止、失敗時停止、ログと保存世代、意図したmainだけのpullを確認する。
