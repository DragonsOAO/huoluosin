const fs=require('node:fs/promises');
const path=require('node:path');
const sharp=require('../.cache/site-tools/node_modules/sharp');
module.exports=async function optimizeSales(doc,root,galleryScript){
 const assetDir=path.join(root,'dist/assets');
 const report={method:'Static delivered asset bytes; not browser timing or field Core Web Vitals',gallery:[],longImages:[]};
 const sizes='(max-width:650px) calc(100vw - 40px), (max-width:1200px) 45vw, 530px';
 const buttons=[...doc.querySelectorAll('.product-thumbnails button')];
 for(const button of buttons){
  const input=path.join(root,'dist',button.dataset.image),name=path.parse(input).name;
  const variants={thumb:name+'-thumb-v75.webp',small:name+'-640-v75.webp',large:name+'-1100-v75.webp'};
  await Promise.all([[variants.thumb,160,78],[variants.small,640,88],[variants.large,1100,90]].map(async([file,width,quality])=>sharp(input).resize({width,withoutEnlargement:true}).webp({quality,effort:5}).toFile(path.join(assetDir,file))));
  const thumb=button.querySelector('img');thumb.src='assets/'+variants.thumb;thumb.setAttribute('loading','lazy');thumb.setAttribute('decoding','async');
  button.dataset.image='assets/'+variants.large;
  button.dataset.srcset='assets/'+variants.small+' 640w, assets/'+variants.large+' 1100w';
  report.gallery.push({before:(await fs.stat(input)).size,thumbnail:(await fs.stat(path.join(assetDir,variants.thumb))).size,mobile:(await fs.stat(path.join(assetDir,variants.small))).size});
 }
 const main=doc.querySelector('.product-display img');main.src=buttons[0].dataset.image;main.setAttribute('srcset',buttons[0].dataset.srcset);main.setAttribute('sizes',sizes);main.setAttribute('loading','eager');main.setAttribute('decoding','async');
 const host=doc.querySelector('.product-display');host.classList.add('skeleton-host','is-loading');host.setAttribute('aria-busy','true');
 for(const image of doc.querySelectorAll('.extended-sales-art>img')){
  const input=path.join(root,'dist',image.getAttribute('src')),name=path.parse(input).name;
  const small=name+'-640-v75.webp',large=name+'-1000-v75.webp';
  await Promise.all([[small,640,90],[large,1000,92]].map(async([file,width,quality])=>sharp(input).resize({width,withoutEnlargement:true}).webp({quality,effort:5}).toFile(path.join(assetDir,file))));
  image.src='assets/'+large;image.setAttribute('srcset',`assets/${small} 640w, assets/${large} 1000w`);image.setAttribute('sizes','(max-width:650px) 100vw, 850px');
  const wrapper=doc.createElement('div');wrapper.className='sales-skeleton skeleton-host is-loading';wrapper.style.aspectRatio=image.getAttribute('width')+'/'+image.getAttribute('height');wrapper.setAttribute('aria-busy','true');image.replaceWith(wrapper);wrapper.append(image);
  report.longImages.push({before:(await fs.stat(input)).size,mobile:(await fs.stat(path.join(assetDir,small))).size,desktop:(await fs.stat(path.join(assetDir,large))).size});
 }
 doc.querySelectorAll('link[rel="preload"][as="image"]').forEach(node=>node.remove());
 const preload=doc.createElement('link');preload.rel='preload';preload.as='image';preload.href=main.getAttribute('src');preload.setAttribute('imagesrcset',main.getAttribute('srcset'));preload.setAttribute('imagesizes',sizes);preload.setAttribute('fetchpriority','high');doc.head.append(preload);
 const enabled=doc.createElement('script');enabled.textContent="document.documentElement.classList.add('has-skeleton')";doc.head.append(enabled);
 const css=doc.createElement('style');css.textContent='.skeleton-host{position:relative;overflow:hidden}.sales-skeleton>img{display:block;width:100%;height:auto;scroll-margin-top:90px}.has-skeleton .skeleton-host.is-loading{background:#f1eee7}.has-skeleton .skeleton-host.is-loading>img{opacity:0}.has-skeleton .skeleton-host.is-loading:after{content:"";position:absolute;inset:0;background:linear-gradient(105deg,transparent 20%,#ffffffa6 48%,transparent 78%);transform:translateX(-100%);animation:skeleton-shimmer 1.4s ease-in-out infinite;pointer-events:none}.skeleton-host>img{transition:opacity .18s ease}@keyframes skeleton-shimmer{to{transform:translateX(100%)}}@media(prefers-reduced-motion:reduce){.has-skeleton .skeleton-host.is-loading:after{animation:none;transform:none;background:#eeeae2}.skeleton-host>img{transition:none}}@media(max-width:650px){.product-ribbon{display:flex;align-items:center;justify-content:center;gap:10px;padding:15px 12px;flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;font-size:11px;letter-spacing:0}.product-ribbon::-webkit-scrollbar{display:none}.product-ribbon>span{flex:0 0 auto}.product-ribbon>span:before{display:none}.product-ribbon>b{display:block;flex:0 0 auto;font-size:8px}.sales-skeleton>img{scroll-margin-top:74px}}@media(max-width:350px){.product-ribbon{gap:7px;font-size:10px;padding:14px 8px}}';doc.head.append(css);
 const dockStyle=doc.createElement('style');dockStyle.textContent='@media(max-width:650px){.social-dock{left:auto!important;right:10px!important;bottom:calc(18px + env(safe-area-inset-bottom,0px));transform:none!important;flex-direction:column;gap:7px;padding:7px;border-radius:999px;width:auto;max-width:none;background:#fffdf5d9;box-shadow:0 4px 18px #31412c18;border:1px solid #e4e8da;backdrop-filter:blur(10px)}.social-dock .social-icon{width:38px;height:38px;min-width:38px;min-height:38px;flex:0 0 38px}.social-dock .social-icon svg{width:19px;height:19px}.social-dock .social-icon.to-top svg{width:21px;height:21px}footer.simple-footer{padding-bottom:35px}}';doc.head.append(dockStyle);
 galleryScript.textContent=`document.querySelectorAll('.product-thumbnails button').forEach(button=>button.addEventListener('click',()=>{const image=document.querySelector('.product-display img');if(image.getAttribute('src')===button.dataset.image)return;const host=image.parentElement;host.classList.add('is-loading');host.setAttribute('aria-busy','true');image.alt=button.dataset.alt;image.style.objectFit=button.dataset.fit;image.srcset=button.dataset.srcset;image.src=button.dataset.image;document.querySelectorAll('.product-thumbnails button').forEach(item=>item.setAttribute('aria-pressed',String(item===button)))}));`;
 const runtime=doc.createElement('script');runtime.textContent=`document.querySelectorAll('.skeleton-host>img').forEach(image=>{const finish=async()=>{const source=image.currentSrc||image.src;try{if(image.complete&&image.naturalWidth)await image.decode()}catch{}if(source!==(image.currentSrc||image.src))return;image.parentElement.classList.remove('is-loading');image.parentElement.setAttribute('aria-busy','false')};image.addEventListener('load',finish);image.addEventListener('error',finish);if(image.complete)finish()});`;doc.body.append(runtime);
 await fs.writeFile(path.join(root,'source/performance-v75.json'),JSON.stringify(report,null,2));
};
