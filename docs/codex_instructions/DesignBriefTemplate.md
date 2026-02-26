# `<ComponentName>` - DesignBrief

## 目的 / スコープ

- 何を解決して、どのような役割のコンポーネントか

---

## やること / やらないこと（v1で切る）

### やること

- v1でやること

### やらないこと

- v1でやらないこと（将来に回す）

---

## API設計 (Props)

### 方針

- 方針

### Props一覧（必須/任意）

- `variant?: ...`（default: ...）
- `size?: ...`（default: ...）
- `className?: string`
- `children?: ReactNode` / `label?: string`（方針）
- `...rest`（透過する/しない、対象要素）

#### Defaults

- デフォルト挙動（variant/size/要素など）

#### Constraints

- 禁止事項 / 期待される使い方

#### その他の補足説明

- 型と制約
- size / variant 定義
- className / ...rest

etc

---

## Semantics / A11y

- 使用するHTML要素（例: button/h2/hr）
- 必要な属性（type, aria-\* など）

---

## スタイリング設計（CSS Modules）

### 方針とCSSクラス案

- クラス構成:
  - `root`
  - `variant` classes: ...
  - `size` classes: ...
  - `state` classes: ...（必要な場合のみ）
- 実装側の class 結合方針:
  - `[styles.root, styles[variant], styles[size], className].filter(Boolean).join(' ')`
- tokens / globals 参照方針（あれば）

---

## Story設計 (Stories)

### 必須StoryセットとargTypesカテゴリ

- title: `Components/<ComponentName>`
- 必須Stories:
  - Default
  - Variant: ...
  - Size: ...
  - State: ...（該当する場合のみ）
- argTypes カテゴリ:
  - variant / size / state / content / a11y（必要分）

## Docs (MDX)

### Docs接続

### MDX設計

- セクション:
  - 使用例
  - 使用方法
  - 注意事項
  - Stories一覧（`<Stories />`）
- Canvas/Controls の対象Story: Default（原則）

---

## QA観点

---

## 判断が必要な点（確定案）

---

## Non-Goals / Future

- v2候補（必要なら）
