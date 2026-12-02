# 前宸生技｜活絡芯

活絡芯商品介紹網站，整合產品圖片、配方特色、食用資訊與購買入口，提供桌機與手機的完整瀏覽體驗。

**[瀏覽網站](https://dragonsoao.github.io/huoluosin/)** · **[LINE 諮詢](https://lin.ee/TxLE0P8)** · **[蝦皮購買](https://shopee.tw/product/1348814938/43170748724)**

## 網站內容

- **商品總覽**：產品名稱、規格、七張可切換商品圖，以及諮詢與購買入口。
- **品牌影片區**：提供內嵌影片播放器，支援手機頁內播放；以影片本身畫面預覽，預先載入中繼資料。
- **商品圖文介紹**：連續長頁呈現家庭陪伴、四種酵素配方、產品細節、食用方式與營養標示。
- **官方聯繫**：LINE、蝦皮、Instagram、Facebook 與電話連結。

桌機版採置中排版與頁內導覽；手機版採直向閱讀、可滑動商品縮圖、單行產品特色列，以及右下角小型橫向懸浮欄。長條介紹圖與影片區保留一致的左右留白。

## 載入與互動

網站使用預先產生的靜態 HTML，圖片依螢幕尺寸提供 WebP 版本。商品縮圖採獨立小圖，下方介紹圖片延後載入，並預留圖片尺寸以減少版面位移。

商品主圖與長頁圖片提供骨架載入動畫，圖片完成載入後自動移除；亦支援減少動態效果的系統偏好。

## 本機預覽

安裝 Node.js 後，在專案根目錄執行：

```sh
node preview.cjs
```

開啟 [本機網站](http://127.0.0.1:4173/)。預覽伺服器直接提供 `dist/` 的靜態內容。

## 更新與維護

| 路徑 | 用途 |
| --- | --- |
| `index.html` | GitHub Pages 網站入口 |
| `dist/index.html` | 本機預覽入口 |
| `dist/assets/` | 商品圖片、長頁圖文與響應式圖片 |
| `source/sales-shell.html` | 網站基礎結構 |
| `tools/export-sales-insert.cjs` | 商品頁版型、導覽、圖集與手機版設定 |
| `tools/optimize-sales.cjs` | 響應式圖片、縮圖與骨架動畫處理 |
| `tools/check-sales-page.cjs` | 圖片路徑、頁內連結與主要區塊檢查 |
| `output/product-info-v60/manifest.json` | 正方形商品資訊圖設定 |
| `output/sales-long-v58/manifest.json` | 長頁圖文設定 |

修改版型與設定後，重新產生網站並執行檢查：

```sh
npm install --prefix .cache/site-tools --no-save --package-lock=false sharp jsdom
node tools/export-sales-insert.cjs
node tools/check-sales-page.cjs
```

`index.html` 與 `dist/index.html` 為產生後的檔案，持續性修改應調整來源與輸出程式。未使用的設計草稿及大型圖片原稿保留於本機，不納入網站發布。

## 發布

網站透過 GitHub Pages 發布，來源為 `main` 分支的根目錄。更新並推送後，由 GitHub Pages 建置與部署。

- 儲存庫：[DragonsOAO/huoluosin](https://github.com/DragonsOAO/huoluosin)
- 網站：[dragonsoao.github.io/huoluosin](https://dragonsoao.github.io/huoluosin/)

產品成分、食用方式與注意事項，請以實際產品包裝標示為準。
