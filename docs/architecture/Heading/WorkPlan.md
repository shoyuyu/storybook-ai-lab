# Heading Work Plan

## component.agent

ToDo

1. `src/components/Heading/Heading.tsx` を作成
2. `src/components/Heading/Heading.module.scss` を作成
3. `src/components/Heading/index.ts` でexport整理
4. `ComponentPropsWithoutRef<'h2'>` 等で `...rest` を透過
5. `as` によりタグ切替
6. `styles.base` + `styles[size]` + `styles[variant]` + `className` を結合

Acceptance Criteria

1. `as` 指定で `h1`〜`h6` のタグが出力される
2. `size`/`variant` のクラスが正しく適用される
3. `className` が追加で付与される
4. `...rest` が透過される

## stories.agent

ToDo

1. `src/components/Heading/Heading.stories.ts` を作成
2. `Default` / `Sizes` / `Variants` / `Semantic` を用意
3. `argTypes` に `size`/`variant`/`as` をカテゴリ分け
4. `parameters.docs.page` に `HeadingDocument` を接続

Acceptance Criteria

1. 必須Storyが揃う
2. `args`/`controls` で操作可能
3. `parameters.docs.page` が正しく指定される

## docs.agent

ToDo

1. `src/components/Heading/Heading.mdx` を作成
2. 「使用例 / 使用方法 / 注意事項」 + Stories一覧（Divider方式）
3. Storyの参照が正しく動く構成にする

Acceptance Criteria

1. MDXがStorybook Docsに表示される
2. Divider方式でStories一覧が表示される

## qa.agent

ToDo

1. `as` と `size` の独立性を確認
2. `className` の追加適用を確認
3. `...rest` の透過を確認
4. `styles[size]` の整合性確認
5. Docs接続漏れの確認

Acceptance Criteria

1. 上記の壊れやすい点に問題なし
2. 破壊的変更が混入していない
