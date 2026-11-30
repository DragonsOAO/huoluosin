const originalImageStyle=document.createElement('link');originalImageStyle.rel='stylesheet';originalImageStyle.href='original-images-v34.css';document.body.append(originalImageStyle);
const originalGalleryStyle=document.createElement('link');originalGalleryStyle.rel='stylesheet';originalGalleryStyle.href='original-gallery-v35.css';document.body.append(originalGalleryStyle);
const originalChapter=document.querySelector('.spread-collage');
originalChapter.classList.add('original-image-chapter');
const originalSubjects=[
 {label:'配方特色',image:'assets/ingredient.jpg',alt:'活絡芯原始納豆原料與配方特色介紹圖',title:'從納豆原料，<br>認識酵素複方。',copy:'納豆激酶搭配中性蛋白酶、脂肪酶與類角蛋白酶，四種成分，一起認識。'},
 {label:'家庭陪伴',image:'assets/family-remade-v36.png',alt:'活絡芯家庭陪伴宣傳圖：把關心放進每一天',title:'給自己，<br>也給在乎的家人。',copy:'為家人挑選日常保養品，從了解配方、食用方式與注意事項開始。'},
 {label:'產品特色',image:'assets/features-remade-v36.png',alt:'活絡芯產品特色：四種酵素複方、植物性膠囊、台灣製造',title:'多了解一點，<br>讓選擇更清楚。',copy:'從配方組合、產品標示到檢驗資訊，了解品牌介紹的產品特色。'}
];
originalChapter.classList.add('original-gallery');
originalChapter.innerHTML='<div class="original-gallery-wrap"><div class="original-gallery-heading"><div><span class="spread-eyebrow">深入認識活絡芯</span><h2>從配方，到日常保養。</h2></div><span class="gallery-swipe-hint">左右滑動，了解更多 →</span></div><div class="original-gallery-track" tabindex="0" role="region" aria-label="活絡芯產品圖文，可左右滑動">'+originalSubjects.map((subject,index)=>'<figure class="original-gallery-item"><figcaption><span>0'+(index+1)+'</span><h3>'+subject.label+'</h3></figcaption><img src="'+subject.image+'" alt="'+subject.alt+'" loading="lazy" draggable="false"></figure>').join('')+'</div></div>';
