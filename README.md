# 前宸生技網站 Demo

前宸生技「活絡芯」單頁網站示範版，包含桌面與手機版排版。

## 本機預覽

需安裝 Node.js，無須安裝套件。

```sh
node preview.cjs
```

開啟 http://127.0.0.1:4173/。

## 檔案

- `dist/`：靜態網站、樣式、腳本與圖片素材。
- `preview.cjs`：本機預覽伺服器。
- `image-prompts-v36.md`：最近兩張宣傳圖片的製作提示詞。

Instagram、LINE、蝦皮與 Facebook 官方連結已啟用，設定集中於 `source/social-links.json`。電話連結與頁內導覽可正常使用。

## GitHub Pages

根目錄的 `index.html` 直接呈現網站，`dist/index.html` 同時提供本機預覽，圖片與樣式皆使用相對路徑。

在 GitHub 的 Settings → Pages，選擇 Deploy from a branch，來源為 `main`、`/ (root)`。

網站入口：https://dragonsoao.github.io/qianchen-biotech-demo/

## 載入最佳化

網站已預先輸出完整 HTML，訪客不再依序下載多個腳本來重組版面。正式使用的圖片採 WebP，並提供尺寸預留空間；橫向圖集的三張圖會直接載入。

目前為商品詳情頁：七張可切換商品圖、品牌影片預留封面、加長圖文介紹、精簡頁尾。手機版隱藏選單與品牌長文，產品特色單行排列；懸浮社群欄位於右下角垂直排列。

`source/sales-shell.html` 保留網站原始結構，`tools/export-sales-insert.cjs` 輸出目前版型，`tools/optimize-sales.cjs` 產生響應式 WebP、縮圖與骨架動畫。`output/product-info-v60/manifest.json` 和 `output/sales-long-v58/manifest.json` 定義新增圖片。其他 `output/` 設計原圖保留於本機。

重新輸出及驗證：

```sh
npm install --prefix .cache/site-tools --no-save --package-lock=false sharp jsdom
node tools/export-sales-insert.cjs
node tools/check-sales-page.cjs
```
