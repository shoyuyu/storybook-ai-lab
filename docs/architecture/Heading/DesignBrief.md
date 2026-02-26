# Heading Design Brief

## 目的 / スコープ

Headingはデザインシステムのプリミティブとして、見出しのセマンティクスとタイポサイズを一貫して提供する。Vite + React + TypeScript + Storybook 前提、CSS Modulesで実装する。

## やること / やらないこと（v1で切る）

やること

1. `h1`〜`h6` のセマンティックタグ切替
2. 見た目のサイズ切替
3. `variant`/`size` のユニオン型設計
4. `className` での拡張
5. `...rest` によるHTML属性透過

やらないこと

1. 複雑なpolymorphic設計（`ElementType`まで広げない）
2. 文字列以外の複雑なデータモデル（`label`/`text`専用propsは不要）
3. 自動マージン制御やレイアウト責務
4. テーマ切替やトークンの注入ロジック

## API設計（Props）

方針

1. v1は最小で運用が壊れない設計を優先
2. セマンティクスは限定範囲に閉じる
3. 表示要素は `children` を必須とする

Props一覧

1. `children: ReactNode`（必須）
2. `as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'`（任意, default=`'h2'`）
3. `size?: 'xl' | 'lg' | 'md' | 'sm' | 'xs'`（任意, default=`'md'`）
4. `variant?: 'default' | 'muted' | 'accent'`（任意, default=`'default'`）
5. `className?: string`（任意）
6. `...rest`（`ComponentPropsWithoutRef<'h2'>` などでHTML属性透過）

as の型と制約

1. v1は `as?: 'h1'...'h6'` 固定
2. 理由: セマンティクスの逸脱を防ぎ、運用の壊れにくさを優先
3. `as` 変更時でも `size` は独立に指定可能

size / variant 定義（例）

1. `size`: `xl | lg | md | sm | xs`
2. `variant`: `default | muted | accent`

className / ...rest

1. `className` は `styles.base` と結合
2. `...rest` はHTML属性透過
3. `ComponentPropsWithoutRef<Tag>` を用いて型安全化

## スタイリング設計（CSS Modules）

方針

1. ベースクラス + variant/size を独立クラス化
2. `styles[size]` / `styles[variant]` の参照前提
3. ユニオンとクラス名を一致させる

CSSクラス案

1. `base`
2. `xl | lg | md | sm | xs`
3. `default | muted | accent`

## Story設計

必須Storyセット

1. `Default`
2. `Sizes`（size網羅）
3. `Variants`（variant網羅）
4. `Semantic`（`as` 網羅）

argTypesカテゴリ

1. `size`
2. `variant`
3. `as`
4. `className`

Docs接続

1. `parameters.docs.page = HeadingDocument` で `Heading.mdx` を接続

## MDX設計

構成

1. 使用例
2. 使用方法
3. 注意事項
4. 末尾にStories一覧（Divider方式）

## QA観点

壊れやすい点

1. `as` と `size` の独立性が壊れる
2. `...rest` が透過されない
3. `className` が適用されない
4. `styles[size]` とユニオンのズレ
5. `parameters.docs.page` の接続漏れ

## 判断が必要な点（確定案）

1. `as` は `h1`〜`h6` の固定型にする
   理由: v1の運用安定性を優先、セマンティクス逸脱を防止
2. `children` は必須にする
   理由: 見出しはテキストや要素の内容が必須であり、`label`/`text`専用propsは冗長
