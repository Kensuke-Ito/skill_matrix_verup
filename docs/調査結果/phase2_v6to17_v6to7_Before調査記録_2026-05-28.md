# フェーズ2 v6 -> v7 Before 調査記録（2026-05-28）

## 1. 記録ヘッダ
- 実行日: 2026-05-28
- 実行者: Copilot
- ブランチ: phase2/angular-v5-to-v6
- 対象段: v6 -> v7
- 実行ディレクトリ: frontend
- Node バージョン: v14.17.6
- npm バージョン: （未採取）
- Angular CLI バージョン（実行前）: `@angular/cli ^6.2.9`（package.json）

## 2. Before 調査観点と証跡

### 2.1 Renderer -> Renderer2
- 観点: 旧 `Renderer` 利用有無
- 証跡:
  - `src/framework/ui/frame/three-pane-frame.component.ts` で `Renderer` 利用
  - `src/framework/ui/frame/one-Pane-Frame.component.ts` で `Renderer` 利用
  - `src/framework/ui/frame/two-Pane-Frame.component.ts` で `Renderer` 利用
  - `src/framework/ui/dialog/dialog.component.ts` で `Renderer` 利用
  - `src/framework/ui/header/header.component.ts` で `Renderer` 利用
  - `src/app/components/utils/mrt-grid/muratec-grid.component.ts` は `Renderer2` 利用
- 判定: 該当あり（置換対象あり）

### 2.2 HttpModule/Http -> HttpClient
- 観点: `@angular/http` の残存有無
- 証跡:
  - `src/app/modules/shared.module.ts` で `HttpModule` import
  - `src/app/services/SearchEvaled.service.ts` で `Http` import
  - `src/framework/service/loadingService.ts` で `Http` import
- 判定: 該当あり（移行対象あり）

### 2.3 ngModel + reactive forms 併用
- 観点: 同一画面/同一フォームでの混在
- 証跡:
  - `ngModel` 利用は多数検出
  - `ngModel` を含む HTML に対して `formControlName`/`[formGroup]` の同一ファイル混在は今回検出なし
  - TS 側では `FormControl`/`FormGroup` 利用を検出
- 判定: 要精査（TS/テンプレート突合を継続）

### 2.4 rxjs-tslint / rxjs-compat
- 観点: 自動移行可否と互換レイヤ依存
- 証跡:
  - `package.json` に `rxjs-compat ^6.3.3`
  - `package.json` に `rxjs-tslint` 記載なし
- 判定: `rxjs-compat` は該当あり、`rxjs-tslint` は導入判断が必要

### 2.5 Service Worker 設定
- 観点: `ngsw-config.json` と `versionedFiles`
- 証跡:
  - `frontend/src/ngsw-config.json` 未存在
- 判定: 現時点該当なし（SW未導入前提）

### 2.6 TypeScript / Node 要件
- 観点: v6->v7 段の要件充足
- 証跡:
  - `package.json` で `typescript ~2.9.2`
  - 実行環境 Node `v14.17.6`
- 判定: Node 要件充足、TS は更新影響の確認が必要

### 2.7 Material / screenshot tests
- 観点: Material追随と screenshot test 再生成有無
- 証跡:
  - `package.json` で `@angular/material ^6.4.7`
  - frontend 配下で screenshot/snapshot キーワード未検出
- 判定: Material更新は該当、screenshot test は現時点対象外

## 3. Before 結論
- v6 -> v7 Before として、主要な移行リスク（Renderer, Http, rxjs-compat, Material）は確認済み。
- Service Worker と screenshot test は現時点では直接影響が小さい。
- `ngModel` と reactive forms の混在は追加精査対象として継続。

## 4. 次アクション（Update前）
1. 調査用 worktree を作成する。
2. Node と npm の実行固定値を記録する。
3. v6 -> v7 の Update を dry-run から実行する。
4. dry-run 不十分時のみ実更新で差分採取する。
