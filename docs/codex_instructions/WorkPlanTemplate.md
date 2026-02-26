# `<ComponentName>` Work Plan

## 0. Context

- DesignBrief参照: `<path>`
- 実装対象: `<ComponentName>`
- v1スコープ内のみ実装する
- 依存追加禁止
- 設定変更禁止
- CSS Modules（\*.module.scss）前提
- Storybook DocsはDivider方式

---

## 1. component.agent

### 1.1 Responsibility

コンポーネントの実装と公開API整備。

設計を具現化することのみが責務。  
仕様の変更は禁止。

### 1.2 Files

- `src/components/<ComponentName>/<ComponentName>.tsx`
- `src/components/<ComponentName>/<ComponentName>.module.scss`
- `src/components/<ComponentName>/index.ts`

### 1.3 Implementation ToDo

#### A. API実装

- DesignBrief通りにpropsを定義
- variant / size はユニオン型
- default値を設定
- `className?: string` を受け取る
- 必要に応じて `...rest` を透過
  - `ComponentPropsWithoutRef<...>` を利用
- セマンティクス制御（例: `as`）を実装（必要な場合）

#### B. Styling実装

- `styles.base` を定義
- variantクラスは独立
- sizeクラスは独立
- stateクラスは必要時のみ
- ユニオン型とSCSSクラス名を一致させる

#### C. クラス結合

```ts
;[styles.base, styles[variant], styles[size], className]
  .filter(Boolean)
  .join(' ')
```

#### D. export整備

- index.ts で named export
- default exportは使用しない（原則）

### 1.4 Acceptance Criteria

- 型エラーなし
- props構造がDesignBriefと一致
- variant / size が独立適用
- className が消失しない
- ...rest が透過される
- index.ts が公開APIとして正しい

---

## 2. stories.agent

### 2.1 Responsibility

視覚的挙動の可視化とAPI網羅性の保証。

### 2.2 Files

`src/components/<ComponentName>/<ComponentName>.stories.ts(x)`

### 2.3 Implementation ToDo

#### A. Meta定義

- title: `'Components/<ComponentName>'`
- component: `<ComponentName>`
- layout を適切に指定
- `parameters.docs.page = <ComponentName>Document`

#### B. Story構成

最低限：

- Default
- Primary axis（例: size）
- Secondary axis（例: variant）
- Semantic axis（必要な場合）

#### C. Controls設計

- argTypesカテゴリ分け
  - size
  - variant
  - semantic
  - content
- 不要なcontrolは無効化（Controlsでexcludeプロパティ設定）

### 2.4 Acceptance Criteria

- Defaultが表示される
- Controlsが動作する
- DocsタブがMDXに切り替わる
- スコープ外Storyが追加されていない

---

## 3. docs.agent

### 3.1 Responsibility

コンポーネントの設計意図を明文化し、Storyと接続する。

### 3.2 Files

`rc/components/<ComponentName>/<ComponentName>.mdx`

### 3.3 Implementation ToDo

#### A. 基本構成

```mdx
import {
  Meta,
  Title,
  Subtitle,
  Description,
  Canvas,
  Controls,
  Stories,
} from '@storybook/addon-docs/blocks'
import * as Stories from './<ComponentName>.stories'

<Meta of={Stories} />
```

#### B. セクション構成

1. 使用例
2. 使用方法
3. 注意事項

#### C. Canvas/Controls

```mdx
<Canvas of={Stories.Default} />
<Controls of={Stories.Default} />
```

#### D. 末尾にStories一覧

```mdx
<Stories />
```

### 3.4 Acceptance Criteria

- Docsタブで表示される
- DefaultがCanvasに表示される
- Stories一覧が出る
- Storyとの乖離がない

---

## 4. qa.agent

### 4.1 Responsibility

設計逸脱・スコープ逸脱・破壊的変更の検出。

### 4.2 Verification Points

#### A. 設計整合

- DesignBriefとの一致
- propsの逸脱なし
- default値一致

#### B. 独立性確認

- variantとsize独立
- セマンティクス依存なし

#### C. スタイリング整合

- ユニオンとSCSSクラス一致
- className消失なし

#### D. Story確認

- Default存在
- 主要軸網羅
- Docs接続正常

#### E. スコープ確認

- v1外機能なし
- 不要な抽象化なし

### 4.3 Acceptance Criteria

- Highリスクなし
- 破壊的変更なし
- lintエラーなし（環境前提）
- Storybookで正常表示

---

## 5. Global Done Definition

- 本タスクは以下を満たした場合に完了とする：
- `Components/<ComponentName>` がStorybookに表示される
- DocsタブにMDXが表示される
- Default StoryがCanvas表示可能
- CSS Modulesが適用される
- DesignBriefと整合している
- v1スコープ外機能が含まれていない
