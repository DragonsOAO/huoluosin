const revisionStyle=document.createElement('link');revisionStyle.rel='stylesheet';revisionStyle.href='revision-v9.css';document.body.append(revisionStyle);
document.querySelector('.formula-header .eyebrow').textContent='活絡芯・配方介紹';
document.querySelector('.formula-header h2').innerHTML='從原料到配方，<br><span>了解每一項選擇。</span>';
document.querySelector('.formula-header>p').textContent='納豆激酶、中性蛋白酶、脂肪酶、類角蛋白酶。';
document.querySelectorAll('.ingredient-stack article p').forEach(el=>el.remove());
document.querySelector('.formula-composition').insertAdjacentHTML('beforeend','<div class="formula-seal" aria-hidden="true">植物性<br>膠囊</div>');
const topButton=document.createElement('a');topButton.className='social-icon to-top';topButton.href='#top';topButton.setAttribute('aria-label','回到頂部');topButton.title='回到頂部';topButton.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5h14M6 14l6-6 6 6M12 8v13" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';document.querySelector('.social-dock').append(topButton);
document.querySelector('.library-heading .eyebrow').textContent='深入認識活絡芯';
document.querySelector('.library-heading h2').innerHTML='每一份關心，<br><span>都有值得了解的細節。</span>';
document.querySelector('.library-heading>p').textContent='選擇主題，查看完整商品介紹。';
const gallery=document.querySelector('.gallery');const galleryItems=[...gallery.children];const subjects=['家庭陪伴','週期介紹','產品特色','日常關懷','食用資訊'];
const tabs=document.createElement('div');tabs.className='product-topics';tabs.setAttribute('aria-label','商品介紹主題');
const topicButtons=subjects.map((label,i)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.setAttribute('aria-pressed',String(i===0));b.addEventListener('click',()=>activateTopic(i));tabs.append(b);return b;});
function activateTopic(index){galleryItems.forEach((item,i)=>{item.hidden=i!==index;item.classList.toggle('active-topic',i===index);topicButtons[i].setAttribute('aria-pressed',String(i===index));});}
gallery.before(tabs);activateTopic(0);
document.querySelector('.gallery-note').textContent='點選介紹圖可放大閱讀。食用方式與注意事項請以產品標示為準。';
document.querySelector('footer .footer-top').innerHTML='<div class="footer-brand"><img src="assets/logo.png" alt="前宸生技有限公司"><p>用心關懷，日常陪伴。</p></div><div class="footer-info"><h3>聯絡前宸</h3><a class="footer-phone" href="tel:0423238058">04-23238058</a><p>臺中市南區信義南街 75 號<br>統一編號 60615239</p></div><div class="footer-menu"><h3>官方購物管道</h3><a href="https://qianchen20241231.bvshop.tw/" target="_blank" rel="noopener noreferrer">前宸品牌商城</a><a href="https://shopee.tw/shop/1348814938" target="_blank" rel="noopener noreferrer">蝦皮官方賣場</a><a href="https://www.instagram.com/qianchenbiotech/" target="_blank" rel="noopener noreferrer">Instagram</a></div>';
const chaptersScript=document.createElement('script');chaptersScript.src='product-chapters.js';document.body.append(chaptersScript);
