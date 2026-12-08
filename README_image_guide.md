# モックアップと元デザインの登録方法

一覧はモックアップ、詳細は実際のデザインを表示する構成です。HTMLは10個のままです。

1. モックアップ画像を `detail_images/mockups/` に追加します。
2. 元デザイン画像を `detail_images/originals/` に追加します。トンボは書き出し時に取り除きます。
3. `js/projects.js` の一番下に、作品IDに対応した設定を追加します。

```javascript
projects.find(p => p.id === 1).thumbnail = "detail_images/mockups/flyer01.jpg";
projects.find(p => p.id === 1).original = "detail_images/originals/flyer01.jpg";
projects.find(p => p.id === 1).detailImages = [
  { src: "detail_images/originals/flyer01-detail.jpg", caption: "文字組み・余白" }
];
```

パンフレットは `original` に中面または表紙を設定し、`detailImages` に表紙・中面・拡大部分を複数追加してください。

**画像がまだ揃っていない作品**は、既存の `image` を一覧と詳細の両方に表示します。これは仮表示です。元デザインやモックアップをAIで再生成していません。

元の `images/` フォルダは一切変更していません。作品をクリックすると `work.html?id=1` のような個別の作品詳細が表示されます。
