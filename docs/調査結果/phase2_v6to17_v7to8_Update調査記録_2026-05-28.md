# フェーズ2 v7 -> v8 Update 調査記録（2026-05-28）

## 1. 記録ヘッダ
- 実行日: 2026-05-28
- 実行者: Copilot
- ブランチ: phase2/angular-v5-to-v6
- 対象段: v7 -> v8
- 実行ディレクトリ: frontend
- Node バージョン: v14.17.6
- npm バージョン: 6.14.15
- Angular CLI バージョン（実行前）: local 6.2.9 / npx指定 8.3.29

## 2. 実行コマンド
```bash
npx @angular/cli@8 update @angular/cli@8 @angular/core@8 @angular/material@8 @angular/cdk@8 --dry-run --force
```

## 3. 実行結果（一次）
- 実行結果: 成功（dry-run）
- dry-run 可否: 可能
- 実行ログ要約:
  - `@angular/core 8.2.14` は 8 系候補として提示
  - 一方で `@angular/compiler 9.1.13` など 9 系候補が混在
  - `NOTE: Run with "dry run" no changes were made.` を確認
- エラー有無: なし（dry-run）

## 4. 判定
- 現在の試行は v6 状態（local CLI 6.2.9）から直接 7 -> 8 コマンドを評価しているため、段階移行の前提が未充足。
- 最小工数方針では再実施せず、9 系候補混在をリスクとして見積レンジへ反映する。

## 5. 次アクション
1. v6 起点 dry-run 継続で 8 -> 9 以降の一次評価を進める。
2. 9 系候補混在は「前提未充足リスク」として No.16-22 見積へ上乗せ反映する。
