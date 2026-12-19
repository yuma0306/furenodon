## ディレクトリ構成

### `src/lib/components`

UI コンポーネントを配置します。SVG アイコンコンポーネントは配下の `Icon/` にまとめています。

### `src/lib/constants`

パス、文字数・件数などの制限値、音声言語、サイト情報などの定数定義を配置します。

### `src/lib/data`

プリセットのフレーズ集などの静的データ（`phrases/`）を配置します。

### `src/lib/functions`

純粋関数、差分計算、Supabase へのデータ読み書きなどのロジックと、そのユニットテスト（`*.test.ts`）を配置します。

### `src/lib/schemas`

Zod によるバリデーションスキーマを配置します。

### `src/lib/stores`

Svelte 5 のリアクティブな状態（`$state` / `$derived`）を持つモジュール（`*.svelte.ts`）を配置します。

### `src/lib/supabase`

Supabase クライアントの初期化や環境変数取得処理を配置します。

### `src/lib/types`

TypeScript の型定義を配置します。

### `src/styles`

`reset.css` や `app.css` などのグローバル CSS を配置します。

## npmコマンド

| コマンド              | 内容                                                        |
| --------------------- | ----------------------------------------------------------- |
| `npm run dev`         | 開発サーバーを起動（`vite dev`）                            |
| `npm run build`       | 本番用ビルドを作成（`vite build`）                          |
| `npm run preview`     | ビルド結果をローカルでプレビュー（`vite preview`）          |
| `npm run check`       | `svelte-kit sync` と `svelte-check` で型・Svelte 診断を実行 |
| `npm run check:watch` | `svelte-check` をウォッチモードで実行                       |
| `npm run lint`        | Prettier と ESLint でフォーマット・リントチェックを実行     |
| `npm run format`      | Prettier でコードを自動整形                                 |
| `npm test`            | Vitest でユニットテストを実行（`vitest run`）               |
| `npm run test:watch`  | Vitest をウォッチモードで実行                               |
