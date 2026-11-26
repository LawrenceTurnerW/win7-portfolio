# win7-portfolio

Windows 7 のデスクトップ風ポートフォリオサイトです。
https://lawrenceturnerw.com で公開しています。

- 見た目は [7.css](https://github.com/khang-nd/7.css) を使っています（ウィンドウ部分だけ `7.scoped.css` で適用）
- ホスティングは Cloudflare Workers（Static Assets）
- 「最近の更新」ウィンドウは Worker の `/api/repos` が GitHub API から取得して 3 時間キャッシュします

## できること

- ウィンドウのドラッグ移動・最小化・最大化・閉じる、タスクバー、スタートメニュー（検索つき）、時計
- アイコンは PC ではダブルクリック、スマホではタップで開く
- `https://lawrenceturnerw.com/#projects` のように URL の `#` でウィンドウを指定して開ける
  （`about` / `projects` / `articles` / `recent` / `readme` / `trash`、カンマ区切りで複数可）

## 構成

```
public/          静的ファイル（そのまま配信される）
  index.html     デスクトップとウィンドウの HTML
  style.css      壁紙・タスクバー・スタートメニューなど
  app.js         ウィンドウ管理と、プロジェクト・記事のデータ
  vendor/        7.css（node_modules/7.css/dist からコピー）
src/index.ts     /api/repos（静的ファイルに一致しないリクエストだけここに来る）
```

プロジェクト一覧・記事一覧は `public/app.js` 先頭の `PROJECTS` / `ARTICLES` を編集します。

## 開発

```sh
npm install
npx wrangler dev        # http://localhost:8787
npm test
npx wrangler deploy
```

`/api/repos` は未認証だと GitHub の rate limit に当たりやすいので、本番では権限なしの
fine-grained トークンを secret に入れています。

```sh
npx wrangler secret put GITHUB_TOKEN
```

7.css を更新したときは `public/vendor/` にコピーし直してください。

```sh
cp node_modules/7.css/dist/7.scoped.css public/vendor/
```

## ライセンス

コードは MIT。7.css は MIT License（© Khang Nguyen Duy）です。
