// Freeze the approved design at build time, rather than rebuilding it on each visit.
const fs=require('node:fs/promises');
const path=require('node:path');
const {JSDOM,requestInterceptor,VirtualConsole}=require('../.cache/site-tools/node_modules/jsdom');
const sharp=require('../.cache/site-tools/node_modules/sharp');
const root=path.resolve(__dirname,'..'),dist=path.join(root,'dist');
const localResources={interceptors:[requestInterceptor(async request=>{const parsed=new URL(request.url);if(parsed.hostname!=='demo.local')return new Response('',{headers:{'Content-Type':'text/css'}});const data=await fs.readFile(path.join(dist,decodeURIComponent(parsed.pathname)));return new Response(data,{headers:{'Content-Type':parsed.pathname.endsWith('.js')?'application/javascript':'text/css'}});})]};
async function main(){
 const sourcePath=path.join(root,'source/legacy-index.html');
 await fs.mkdir(path.dirname(sourcePath),{recursive:true});
 let source;try{source=await fs.readFile(sourcePath,'utf8');}catch{source=await fs.readFile(path.join(dist,'index.html'),'utf8');await fs.writeFile(sourcePath,source);}
 const errors=[];const virtualConsole=new VirtualConsole();virtualConsole.on('jsdomError',error=>{if(error.type!=='css-parsing')errors.push(error.message);});
 const dom=new JSDOM(source,{url:'https://demo.local/',resources:localResources,runScripts:'dangerously',pretendToBeVisual:true,virtualConsole,beforeParse(window){window.matchMedia=()=>({matches:false,addEventListener(){},removeEventListener(){}});window.performance.getEntriesByType=()=>[];window.scrollTo=()=>{};}});
 const document=dom.window.document;
 await new Promise((resolve,reject)=>{let tries=0;const check=()=>{if(document.querySelectorAll('.original-gallery-item').length===3&&document.querySelector('.brand-footer'))return resolve();if(++tries>150)return reject(new Error('Final design did not render: '+errors.join('; ')));setTimeout(check,20);};check();});
 await new Promise(resolve=>setTimeout(resolve,60));
 if(errors.length)throw new Error(errors.join('\n'));
 // Official destinations are enabled only after the historical draft transforms finish.
 dom.window.eval('externalLinkObserver.disconnect()');
 const socialLinks=JSON.parse(await fs.readFile(path.join(root,'source/social-links.json'),'utf8'));
 function enableSocial(node,key,label){
  const link=node.tagName==='A'?node:document.createElement('a');
  if(link!==node){for(const attr of node.attributes)link.setAttribute(attr.name,attr.value);link.innerHTML=node.innerHTML;node.replaceWith(link);}
  for(const attr of ['data-pending','data-link-pending','aria-disabled','type'])link.removeAttribute(attr);
  link.href=socialLinks[key];link.target='_blank';link.rel='noopener noreferrer';link.title=label;link.setAttribute('aria-label',label);
 }
 const socialLabels={ig:'Instagram',shop:'蝦皮購物',fb:'Facebook',line:'LINE'};
 for(const [key,label] of Object.entries(socialLabels)){
  const node=document.querySelector('.social-dock [data-icon="'+key+'"]');if(node)enableSocial(node,key,label);
 }
 const footerSocialOrder=['ig','shop','fb','line'];
 document.querySelectorAll('.footer-social-grid>*').forEach((node,index)=>{const key=footerSocialOrder[index];enableSocial(node,key,socialLabels[key]);});
 const rules=[];
 for(const node of document.querySelectorAll('link[rel="stylesheet"],style')){
  if(node.tagName==='STYLE')rules.push(node.textContent);
  else rules.push(await fs.readFile(path.join(dist,node.getAttribute('href')),'utf8'));
 }
 let css=rules.join('\n').replace(/@import\s+url\([^;]+;/g,'');
 const assets=['hero-v2.png','care-landscape-v20.png','product-cutout-v7.png','ingredient.jpg','family-remade-v36.png','features-remade-v36.png','specs.jpg'];
 const stats=[];
 for(const asset of assets){
  const input=path.join(dist,'assets',asset),outputName=path.parse(asset).name+'-fast.webp',output=path.join(dist,'assets',outputName);
  const maxWidth=asset==='specs.jpg'?1600:1400;
  await sharp(input).resize({width:maxWidth,withoutEnlargement:true}).webp({quality:86,effort:5}).toFile(output);
  const metadata=await sharp(output).metadata();
  const originalBytes=(await fs.stat(input)).size,bytes=(await fs.stat(output)).size;
  stats.push({asset,originalBytes,bytes});
  css=css.split('assets/'+asset).join('assets/'+outputName);
  for(const img of document.querySelectorAll('img'))if(img.getAttribute('src')==='assets/'+asset){
   img.src='assets/'+outputName;img.width=metadata.width;img.height=metadata.height;img.setAttribute('decoding','async');
   if(img.closest('.original-gallery-track')){img.setAttribute('loading','eager');img.setAttribute('fetchpriority','low');}
  }
 }
 for(const img of document.querySelectorAll('img[src="assets/logo.png"]')){const m=await sharp(path.join(dist,'assets/logo.png')).metadata();img.width=m.width;img.height=m.height;img.decoding='async';}
 document.querySelectorAll('script,style,link[rel="stylesheet"],.brand-loader,noscript,#image-viewer,.toast').forEach(node=>node.remove());
 document.body.insertAdjacentHTML('afterbegin','<div class="site-intro-loader" aria-hidden="true"><div class="loader-inner"><img src="assets/logo.png" alt="" width="540" height="159"><div class="loader-track"></div><div class="loader-caption">QIANCHEN BIOTECH</div></div></div>');
 document.body.removeAttribute('style');document.querySelector('#mobile-site-menu').hidden=true;
 document.querySelector('.mobile-menu-toggle').setAttribute('aria-expanded','false');
 css+='\n/* Intrinsic image dimensions reserve space while preserving the approved layout. */\n.care-story-poster{height:auto}.brand img,.brand-footer-head img{height:auto}\n';
 css+='\n.site-intro-loader{position:fixed;inset:0;z-index:1000;display:grid;place-items:center;background:#fafbf7;animation:intro-dismiss .45s ease 1.25s forwards}.site-intro-loader .loader-inner{width:min(340px,70vw);text-align:center}.site-intro-loader img{display:block;width:100%;height:auto;animation:logoReveal 1s ease both}.site-intro-loader .loader-track{height:2px;width:65%;margin:35px auto 0;background:#e1e7da;overflow:hidden}.site-intro-loader .loader-track:after{content:"";display:block;width:100%;height:100%;background:#396e45;transform-origin:left;animation:progressFill 1s ease both}.site-intro-loader .loader-caption{font-size:10px;color:#8c9b80;letter-spacing:.22em;margin-top:20px}@keyframes intro-dismiss{to{opacity:0;visibility:hidden;pointer-events:none}}@media(prefers-reduced-motion:reduce){.site-intro-loader{display:none}.site-intro-loader img,.site-intro-loader .loader-track:after{animation:none}}\n';
 await fs.writeFile(path.join(dist,'site-v37.css'),css);
 const fonts='https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500&family=Noto+Serif+TC:wght@400;500&display=optional';
 document.head.insertAdjacentHTML('beforeend','<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="'+fonts.replaceAll('&','&amp;')+'"><link rel="stylesheet" href="site-v37.css?v=40"><link rel="preload" as="image" href="assets/hero-v2-fast.webp" fetchpriority="high"><script src="site-v37.js?v=40" defer></script>');
 const html='<!doctype html>\n'+document.documentElement.outerHTML;
 await fs.writeFile(path.join(dist,'index.html'),html);
 // The repository root serves the same page directly; no redirect round trip.
 const rootDocument=new JSDOM(html).window.document;
 for(const node of rootDocument.querySelectorAll('[src],[href]'))for(const attr of ['src','href']){const value=node.getAttribute(attr);if(value&&(value.startsWith('assets/')||/^site-v37\./.test(value)))node.setAttribute(attr,'dist/'+value);}
 await fs.writeFile(path.join(root,'index.html'),'<!doctype html>\n'+rootDocument.documentElement.outerHTML);
 const summary={images:stats,before:stats.reduce((n,s)=>n+s.originalBytes,0),after:stats.reduce((n,s)=>n+s.bytes,0),htmlBytes:Buffer.byteLength(html),cssBytes:Buffer.byteLength(css)};
 await fs.writeFile(path.join(root,'source/performance-v37.json'),JSON.stringify(summary,null,2));
 console.log(JSON.stringify(summary));dom.window.close();
}
main().catch(error=>{console.error(error);process.exitCode=1;});
