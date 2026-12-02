const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {JSDOM}=require('../.cache/site-tools/node_modules/jsdom');
const root=path.resolve(__dirname,'..');
for(const file of ['index.html','dist/index.html']){
 const doc=new JSDOM(fs.readFileSync(path.join(root,file),'utf8')).window.document;
 assert.equal(doc.querySelectorAll('.product-thumbnails button').length,7);
 assert.equal(doc.querySelectorAll('.extended-sales-art .sales-skeleton').length,3);
 assert.equal(doc.querySelectorAll('.skeleton-host').length,4);
 assert.equal(doc.querySelectorAll('.original-gallery,.spread-spec,.product-tabs').length,0);
 assert.ok(doc.querySelector('video.brand-video[controls][playsinline]'));
 assert.ok(doc.querySelector('.simple-footer'));
 assert.deepEqual([...doc.querySelectorAll('.social-dock>a')].map(a=>a.getAttribute('aria-label')),['LINE','蝦皮購物','Instagram','Facebook','回到頂部']);
 const refs=[];
 for(const node of doc.querySelectorAll('[src],link[href],[data-image]'))for(const attr of ['src','href','data-image'])if(node.hasAttribute(attr))refs.push(node.getAttribute(attr));
 for(const node of doc.querySelectorAll('[srcset],[imagesrcset],[data-srcset]'))for(const attr of ['srcset','imagesrcset','data-srcset'])if(node.hasAttribute(attr))refs.push(...node.getAttribute(attr).split(',').map(s=>s.trim().split(/\s+/)[0]));
 for(const ref of refs){if(!ref||/^(https?:|data:|tel:|#)/.test(ref))continue;assert.ok(fs.existsSync(path.resolve(root,path.dirname(file),ref.split(/[?#]/)[0])),`${file}: missing ${ref}`);}
 for(const link of doc.querySelectorAll('a')){const href=link.getAttribute('href');if(href?.startsWith('#'))assert.ok(doc.getElementById(href.slice(1)),`Missing anchor ${href}`);}
 console.log(file+': product gallery, skeletons, navigation and assets PASS');
}
