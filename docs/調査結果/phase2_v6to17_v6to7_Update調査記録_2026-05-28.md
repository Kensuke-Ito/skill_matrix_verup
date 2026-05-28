# フェーズ2 v6 -> v7 Update 調査記録（2026-05-28）

## 1. 記録ヘッダ
- 実行日: 2026-05-28
- 実行者: Copilot
- ブランチ: phase2/angular-v5-to-v6
- 対象段: v6 -> v7
- 実行ディレクトリ: frontend
- Node バージョン: v14.17.6
- npm バージョン: 6.14.15
- Angular CLI バージョン（実行前）: local 6.2.9 / npx指定 7.3.10

## 2. 実行コマンド
```bash
npx @angular/cli@7 update @angular/cli@7 @angular/core@7 --dry-run --force
npx @angular/cli@7 update @angular/material@7 --dry-run --force
npx @angular/cli@7 update @angular/cli@7 @angular/core@7 @angular/material@7 @angular/cdk@7 --dry-run --force
```

## 3. 実行結果
- 実行結果: 成功（dry-run）
- dry-run 可否: 可能
- 実行ログ要約:
  - local CLI 6.2.9 環境で、npx 指定の CLI 7.3.10 を使って update 計画を表示
  - 更新候補として `@angular/core 7.2.16`、`@angular/cli 7.3.10`、`typescript 3.2.4` ほか Angular 主要パッケージが提示
  - 最終行で `NOTE: Run with "dry run" no changes were made.` を確認
  - Material の dry-run は実行自体は成功したが、`@angular/material 7.3.7` に加えて Angular 本体 `21.2.14` への更新候補を提示
  - 再検証として core/cli/material/cdk を同時指定した dry-run を実行し、`@angular/core 7.2.16`・`@angular/material 7.3.7`・`@angular/cdk 7.3.7` の v7 系固定で提案されることを確認
  - 手順再定義後は v6 -> v7 段階方針と整合
- エラー有無: なし（dry-run）
- リトライ有無: あり（先行の実更新誤実行後に rollback して dry-run を再実行）

## 4. 差分サマリ
- `git status --short`: 差分なし
- `git diff --name-status`: 変更なし（dry-run のため）
- `git diff --stat`: 変更なし（dry-run のため）

## 5. v6 -> v7 Update観点の判定
- No.9（core/cli 更新）: dry-run 実施済み
- No.10（Material v7 更新）: dry-run 実施済み。core/cli/material/cdk 同時指定で v7 系固定の実行手順を確定
- No.11（screenshot test 再生成）: spec ファイルで snapshot 系テストは未検出。再生成対象なし
- No.12（matRippleSpeedFactor/baseSpeedFactor 廃止）: キーワード未検出。現時点の直接修正対象なし

## 6. 次アクション
1. v7固定手順を段別標準コマンドとして次段以降（例: 7 -> 8）にも適用する。
2. 7 -> 8 着手時は同様に core/cli と依存ライブラリを同時指定して dry-run する。
