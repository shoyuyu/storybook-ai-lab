# storybook-ai-lab

このプロジェクトは、仕様駆動でStorybookを育てるための React + TypeScript プロジェクトです。  
生成AI（Codex / GitHub Copilot）による開発の自動化を目的にしています。

## 目的

- 仕様駆動開発の導入
- 設計（Codex）と実装（Copilot）を分離して運用する
- 生成AIを活用したコンポーネント開発の自動化
- 変更時に lint / format を通した品質管理を行う

## 技術スタック

- React 19
- TypeScript
- Vite
- Storybook 10（Docs / a11y / Vitest addon）
- Sass（SCSS Modules）
- ESLint / Stylelint / Prettier

## セットアップ

### 前提

- Node.js: `20.20.0`（`.nvmrc`）

### インストール

```bash
npm install
```

## 開発起動

```bash
# Vite 開発サーバー
npm run dev

# Storybook
npm run storybook
```

## ディレクトリ構成（主要部分）

```text
src/
  components/
    Button/
    Divider/
    Header/
  stories/
    Configure.mdx
  example/
    Page/
```

- `src/components/*` : コンポーネント本体 / stories / mdx を同居
- `src/stories/*` : Storybook 全体向けドキュメント

## コンポーネント

各コンポーネントは以下を基本セットとして管理します。

- コンポーネント本体の実装（`*.tsx`）
- Story（`*.stories.tsx`）
- Docs（`*.mdx`）
- Style（`*.module.scss`）

## 仕様駆動開発（運用方針）

- 最終意思決定 : 人間
- 設計責任 : Codex（設計・レビュー）
- 実装責任 : GitHub Copilot（実装・Story・Docs・QA）
- 実装プロセス : GitHub Copilot のオーケストレーションを採用
  - orchestrator が task を分解して、component / stories / docs / qa エージェントへ割り当てる

### 実行フロー（Headingコンポーネント実績）

1. Codexに要件を渡し、`DesignBrief.md`、`WorkPlan.md`、`ReviewNotes.md` を作成する
2. Codexに GitHub Copilot へ渡す短い委任指示文を作成させる
3. 委任指示文を Copilot の orchestrator に渡す
4. orchestrator が実装タスクを 4 エージェントへ厳密に分解する
5. 分解内容を確認し、実装フェーズ開始を orchestrator に指示する
6. orchestrator 主導で各エージェントが実装・Story・Docs・QAを進める
7. 実装完了後、成果物をレビューして収束させる

上記フローは、設計（Codex）と実装（Copilot）を分離しつつ、仕様の一貫性と再現性を保つための標準手順です。

詳細は以下を参照してください。

- `AGENTS.md`
- `.github/copilot-instructions.md`
- `.github/agents/*.agent.md`
- `docs/architecture/*/DesignBrief.md`
- `docs/architecture/*/WorkPlan.md.md`
- `docs/architecture/*/ReviewNotes.md.md`
