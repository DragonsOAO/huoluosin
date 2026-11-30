const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {JSDOM}=require('../.cache/site-tools/node_modules/jsdom');
const root=path.resolve(__dirname,'..');
for(const relative of ['index.html','dist/index.html']){
 const document=new JSDOM(fs.readFileSync(path.join(root,relative),'utf8')).window.document;
 assert.equal(document.querySelectorAll('.original-gallery-item').length,3,'All campaign images must exist before JavaScript runs');
 assert.equal(document.querySelectorAll('script[src]').length,1,'No waterfall of layout scripts');
 assert.equal(document.querySelectorAll('link[rel="stylesheet"]').length,2,'Only fonts and final stylesheet');
 assert.equal(document.querySelectorAll('.brand-loader').length,0,'No fixed loading delay');
 for(const image of document.querySelectorAll('.original-gallery-item img')){
  assert.equal(image.getAttribute('loading'),'eager','Horizontal gallery must not wait for lazy visibility detection');
  assert.ok(image.hasAttribute('width')&&image.hasAttribute('height'),'Image must reserve intrinsic space');
  assert.ok(image.getAttribute('src').endsWith('.webp'),'Gallery must use compressed delivery images');
 }
 for(const node of document.querySelectorAll('img[src],script[src],link[href]')){
  const value=node.getAttribute('src')||node.getAttribute('href');if(!value||/^https?:/.test(value))continue;
  assert.ok(fs.existsSync(path.resolve(root,path.dirname(relative),value.split('?')[0])),`Missing asset: ${relative} -> ${value}`);
 }
 assert.ok(document.querySelector('#mobile-site-menu').hidden,'Menu starts closed');
 assert.ok(!document.querySelector('.answers-chapter,.choice-chapter'),'Removed sections must stay removed');
 console.log(relative+': initial layout and all images PASS');
}
const report=JSON.parse(fs.readFileSync(path.join(root,'source/performance-v37.json')));
assert.ok(report.after<report.before*.2,'Delivery images must be substantially smaller');
console.log('Images: '+report.before+' -> '+report.after+' bytes');
