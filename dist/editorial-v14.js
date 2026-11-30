const editorialStyle=document.createElement('link');editorialStyle.rel='stylesheet';editorialStyle.href='editorial-v14.css';document.body.append(editorialStyle);
const editorialSpread=document.createElement('div');editorialSpread.className='editorial-spread';
editorialSpread.innerHTML=`
<section class="spread-opening" id="formula"><img src="assets/editorial-product-v14.png" alt="活絡芯紅白盒裝與水杯的日常保養意象" loading="lazy"><div class="spread-opening-copy"><span class="spread-eyebrow">前宸生技 · 活絡芯</span><h2>日常的用心，<br>藏在每個細節裡。</h2><p>從一盒活絡芯，<br>認識配方與膠囊的細節。</p></div><span class="spread-side-note">HUO LUO SIN CAPSULES</span></section>
<section class="spread-collage"><div class="spread-width"><div class="collage-main"><div class="collage-wash"></div><h2 class="collage-vertical">把關心<br>放進日常</h2><figure><img src="assets/editorial-product-v14.png" alt="活絡芯產品攝影" loading="lazy"><figcaption>活絡芯 HUO LUO SIN CAPSULES</figcaption></figure></div><div class="collage-bottom"><div class="collage-details"><img src="assets/capsule-detail-v14.png" alt="膠囊材質與配方的細節意象" loading="lazy"><img src="assets/biotech-formula-v12.png" alt="透明分子結構的生技意象" loading="lazy"></div><div class="collage-prose"><span class="spread-eyebrow">從外層，到內容。</span><h3>一份配方，四種成分。</h3><p>納豆激酶、中性蛋白酶、脂肪酶、類角蛋白酶，搭配植物性膠囊。</p><p>了解每一項成分與標示，<br>讓日常的選擇更清楚。</p><small>膠囊攝影為視覺意象；實際外觀以商品為準。</small></div></div></div></section>
<section class="spread-formula"><div class="spread-width"><div class="formula-editorial-title"><span>活絡芯・配方細節</span><h2>四種成分<br><em>一盒心意</em></h2></div><div class="formula-orbit"><img class="orbit-product" src="assets/product-cutout-v7.png" alt="活絡芯商品包裝" loading="lazy"><div class="orbit-ring" aria-hidden="true"></div><div class="orbit-label natto"><span>NATTOKINASE</span><h3>納豆激酶</h3></div><div class="orbit-label protease"><span>NEUTRAL PROTEASE</span><h3>中性蛋白酶</h3></div><div class="orbit-label lipase"><span>LIPASE</span><h3>脂肪酶</h3></div><div class="orbit-label keratin"><span>KERATINASE</span><h3>類角蛋白酶</h3></div></div><div class="formula-editorial-foot"><span>植物性膠囊</span><span>30 粒／盒</span><span>台灣製造</span></div></div></section>
<section class="spread-family"><img src="assets/family-v5.png" alt="家人相伴的早餐時光" loading="lazy"><div><span class="spread-eyebrow">給自己，也給在乎的人。</span><h2>好好生活，<br>也是一種關心。</h2><p>用心關懷，日常陪伴。<br>前宸生技，重視每一份需求。</p></div></section>
<section class="spread-spec" id="details"><div class="spread-width"><div class="spread-spec-heading"><span class="spread-eyebrow">PRODUCT DETAILS</span><h2>活絡芯中性蛋白酶</h2><p>商品規格與食用前提醒</p></div><div class="spread-spec-body"><dl><div><dt>內容量</dt><dd>30 粒／盒，400 毫克／粒（含膠囊重）</dd></div><div><dt>成分</dt><dd>納豆激酶、中性蛋白酶、脂肪酶、類角蛋白酶</dd></div><div><dt>膠囊成分</dt><dd>植物性膠囊</dd></div><div><dt>原產地</dt><dd>台灣</dd></div><div><dt>保存方式</dt><dd>避免陽光直射與受潮，存放於陰涼乾燥處。</dd></div></dl><div class="spread-caution"><h3>食用前，請先留意。</h3><p>孕婦、哺乳婦女、手術前後及剛中風患者請勿食用。若有凝血功能不佳或服用抗凝血藥物，請務必諮詢醫師後食用。</p><p>本產品含大豆及其製品，不適用對其過敏者。完整成分、食用方式及注意事項，請以實際產品標示為準。</p></div></div><details class="spread-nutrition"><summary>營養標示與原始商品規格</summary><img src="assets/specs.jpg" alt="活絡芯完整營養標示與原始規格" loading="lazy"></details></div></section>`;
document.querySelector('.blend-chapter').before(editorialSpread);
document.querySelectorAll('.blend-chapter,.label-chapter,.book-chapter').forEach(node=>node.remove());
const benefitsRevision=document.createElement('script');benefitsRevision.src='benefits-v16.js';document.body.append(benefitsRevision);
// Each chapter uses a distinct subject; the carton remains in the main product section.
editorialSpread.querySelector('.spread-opening').remove();
const editorialCollage=editorialSpread.querySelector('.spread-collage');
editorialCollage.id='formula';
editorialCollage.querySelector('.collage-vertical').innerHTML='配方細節<br>清楚呈現';
const collageLead=editorialCollage.querySelector('.collage-main figure img');
collageLead.src='assets/capsule-detail-v14.png';
collageLead.alt='膠囊材質的細節意象';
editorialCollage.querySelector('figcaption').textContent='植物性膠囊 · 視覺意象';
editorialCollage.querySelector('.collage-details img:first-child').src='assets/biotech-formula-v12.png';
editorialCollage.querySelector('.collage-details img:first-child').alt='透明分子結構意象';
editorialCollage.querySelector('.collage-details img:last-child').src='assets/hero-v2.png';
editorialCollage.querySelector('.collage-details img:last-child').alt='自然光影與植物意象';
const formulaObject=editorialSpread.querySelector('.orbit-product');
formulaObject.src='assets/biotech-formula-v12.png';
formulaObject.alt='四種配方成分的生技意象';
editorialSpread.querySelector('.formula-editorial-title h2').innerHTML='四種成分<br><em>清楚了解</em>';
const variationStyle=document.createElement('style');variationStyle.textContent='.spread-collage{padding-top:75px}.collage-main figure>img{object-position:60% center}.orbit-product{left:37%;top:65px;width:42%;height:450px;object-fit:cover;object-position:85% center;transform:none;border-radius:50%;filter:none;opacity:.85;mix-blend-mode:luminosity}.orbit-ring{z-index:3;pointer-events:none}@media(max-width:650px){.spread-collage{padding-top:45px}.orbit-product{left:10%;top:40px;width:80%;height:270px;object-position:85% center}.collage-main figure>img{object-position:64% center}}';document.body.append(variationStyle);
