# Codex 引き継ぎ — 七宗遊園
2026-12-11 / リポジトリ hitisou-yuen/web-site_ver.2
## 起点
- 引き継ぎブランチ codex-handover は release-readiness-review の 8b044082a4660567226f84873d3b2a8c6a95009d から作成。
- main は引き継ぎ準備前に c5aac7dc2a28292952f366820081c246ae5cf02a と確認。main を起点にやり直すと過去の同期作業が失われるため、codex-handover を起点に新しい実装ブランチを作成すること。
- 既存ブランチの順序: main → site-sync-review → media-sync-review → production-sync-review → release-readiness-review → codex-handover。
## 過去の作業記録（前チャットから引き継いだ結果。今回の準備で再実行したものではない）
- media-sync-review の Actions run 48706768494 成功。鮎画像18件のSHA-256確認（15件を images/掴み取り/ から images/ayu/ にコピー、旧ファイル保持。3件は公開サイトから取得）。
- production-sync-review の Actions run 48709534249 / job 149729041052 成功。公開ソース7件 dogrun.html, fishing.html, index.html, main.js, restaurant.html, simulation.js, style.css を SHA-256 照合して同期、追加で bbq.html や営業ルールを編集。Node構文と当時の17ルールテスト合格。最新版仕様に対するテストではない。
- Xserver の ~/github-deploy/hitisou_deploy.py --check を過去に実行: 133管理ファイル、35差分、バックアップ・復元リハーサル CHECK_OK。バックアップ ~/ .github-site-backups （実際のパスは $HOME/.github-site-backups）内 site-20261210T094946Z-DUbXJrh3.tar.gz。旧WordPress old_site は権限問題で対象外。現在の最新版に対する再チェックが必要。
- サーバー国外SSHアクセス制限ON、Cron OFF（前回確認時）。直接SSH接続やサーバー状態の再確認は今回未実施。GitHub Actions経由SSHは制限ON時に失敗していたため、サーバーからのpull方式を採用する計画。
## 未完了・既知の問題
1. SPEC.md の最新版（25項目にわたる対話結果）を実装。現在のコードには古い仕様が残る。特に予約30日、8月毎日営業、年末年始、祝日振替、臨時休業・営業、告知、年齢別人数、BBQ条件、LINE確定条件、30分枠、犬項目の条件表示。
2. 現在 main.js には過去の固定祝日・営業例外や鮎WEB予約追加がある可能性。最新仕様と照合して撤去・修正。access.html に旧営業時間・ドッグラン時間が残っているとの前回確認。全ページで統一。
3. 全メディア照合は未完了。前チャットの media-inventory.json は公開メディア約112件との記録（実数・ハッシュを再確認）。必要なら所有者から原本を受領。GitHubだけに存在する旧画像候補: images/riverside.png, images/story.jpeg, images/story1.png〜story7.png, images/top1.png〜top3.png, images/風景/2024-10-14_09-25-49_947.heic。旧鮎15件も保持中。参照やデプロイ対象を確認し、勝手に削除しない。旧ファイル再公開を避けるため管理マニフェストも確認。
4. HTML/CSS/JS全参照、メディア存在・ハッシュ、料金シミュレーター、予約フォーム、LINE文面、季節表示、PC/スマホ実ブラウザ検証。LINE実送信はしない。テスト環境が不足する場合は明示。
5. review用書込Actions（media-sync-review.yml, production-sync-review.yml）の安全な整理。公開対象に内部文書、テスト、CI、不要画像が含まれないことを確認。SSH・バックアップ検証用既存workflowの目的も確認。
6. 新しい変更内容について Xserver dry-run、バックアップ・復元手順、実際のpull対象とCron設定を検証。サーバー操作権限がない場合は具体的手順を所有者に提示するだけに留める。承認までは実際のデプロイやCron有効化を禁止。
## 推奨実行順
- AGENTS.md と SPEC.md を読んで新規ブランチを作成。現コード・既存テスト・workflow・差分を棚卸し。
- 営業日／日付処理と設定を共通化し、予約・告知・料金と各ページを修正。祝日データは内閣府の一次資料で確認、未確定ケースは明示。
- メディア検証と参照検査を完了。テストを追加し、可能な限り一括で進める。
- 本番反映前に停止し、ブランチ/コミット、変更一覧、仕様別テスト結果、未解決事項、mainとの差分、バックアップとロールバック、公開対象を日本語で報告。所有者承認なしに公開しない。
## Codexに渡す最初の指示
「AGENTS.md・SPEC.md・HANDOVER.mdを読み、codex-handoverを起点に新しい作業ブランチを切ってから、未完了作業を可能な限り一括で実装・検証してください。mainへのマージ、本番デプロイ、Cron有効化は行わず、公開直前に差分・テスト結果・残課題・復元手順を報告して停止してください。」
