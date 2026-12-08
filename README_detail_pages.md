# 作品詳細ページの管理方法

HTMLはトップページ `index.html`、カテゴリー8ページ、作品詳細共通の `work.html` の合計10ページです。

作品の内容を編集するときは `js/projects.js` の該当する作品オブジェクトを変更します。作品一覧からは `work.html?id=1` のようにアクセスします。

`description` は制作概要、`role` は担当範囲、`tools` は使用ツール、`year` は制作年です。`designPoint` を追加すると「デザインで工夫したこと」に表示します。

追加画像を載せる場合は `detail_images` フォルダに画像を保存し、作品データに次の項目を追加してください。

```js
detailImages: [
  {src: "images/brochure01.jpg", caption: "表紙・裏表紙"},
  {src: "detail_images/brochure01_inside.jpg", caption: "中面"},
  {src: "detail_images/brochure01_detail.jpg", caption: "文字組みの拡大"}
]
```

既存の `images` フォルダは一切変更していません。既存画像だけの作品は、画像1点を拡大表示します。
