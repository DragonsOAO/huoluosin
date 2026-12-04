// User-authorized photographic compositing: no generated or rewritten package text.
const fs=require('node:fs/promises');
const path=require('node:path');
const sharp=require('../.cache/site-tools/node_modules/sharp');
const root=path.resolve(__dirname,'..');
const out=path.join(root,'output/package-photo-v94');
const front=[[170,130],[826,107],[826,1231],[170,1230]];
const side=[[830,109],[960,164],[961,1204],[830,1230]];
const jobs=[
 {input:'植物性膠囊.png',output:'日常保養介紹_原圖包裝.png',faces:[
  {source:front,target:[[184,1575],[629,1537],[633,2235],[184,2218]]},
  {source:side,target:[[630,1537],[749,1581],[751,2192],[633,2235]]}],
  preserve:[[[524,2238],[528,2221],[542,2207],[563,2196],[587,2188],[617,2182],[651,2177],[691,2168],[736,2162],[780,2162],[780,2280],[524,2280]]]},
 {input:'植物性膠囊 (2).png',output:'單一配方_原圖包裝.png',faces:[
  {source:front,target:[[224,1788],[708,1788],[708,2548],[225,2548]]}],
  preserve:[[[713,1999],[706,2003],[697,2011],[691,2022],[688,2038],[688,2053],[695,2118],[710,2237],[726,2372],[743,2505],[751,2560],[1100,2600],[1100,1950],[750,1950]],[[501,2560],[507,2553],[530,2545],[561,2539],[596,2534],[635,2527],[679,2520],[711,2521],[731,2534],[746,2560],[760,2645],[480,2645]]]},
 {input:'每一份量0.4公克（1粒）・本包裝含30砂 (1).png',output:'日常保養規格_原圖包裝.png',faces:[
  {source:front,target:[[698,2894],[1024,2866],[1027,3356],[698,3350]]},
  {source:side,target:[[1025,2866],[1109,2900],[1110,3334],[1027,3356]]}],
  preserve:[[[553,3336],[569,3326],[590,3321],[618,3320],[648,3322],[684,3326],[718,3330],[737,3342],[744,3360],[740,3386],[550,3400]]]}
];
function solve(a,b){
 const n=b.length,a2=a.map((r,i)=>[...r,b[i]]);
 for(let i=0;i<n;i++){let p=i;for(let j=i+1;j<n;j++)if(Math.abs(a2[j][i])>Math.abs(a2[p][i]))p=j;[a2[i],a2[p]]=[a2[p],a2[i]];const d=a2[i][i];for(let k=i;k<=n;k++)a2[i][k]/=d;for(let j=0;j<n;j++)if(j!==i){const f=a2[j][i];for(let k=i;k<=n;k++)a2[j][k]-=f*a2[i][k];}}
 return a2.map(r=>r[n]);
}
function transform(from,to){const a=[],b=[];from.forEach(([x,y],i)=>{const [u,v]=to[i];a.push([x,y,1,0,0,0,-u*x,-u*y],[0,0,0,x,y,1,-v*x,-v*y]);b.push(u,v);});return solve(a,b);}
function inside(x,y,p){let v=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [xi,yi]=p[i],[xj,yj]=p[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)v=!v;}return v;}
(async()=>{
 await fs.mkdir(out,{recursive:true});
 const src=await sharp(path.join(root,'dist/assets/product-cutout-v7.png')).removeAlpha().raw().toBuffer({resolveWithObject:true});
 const report=[];
 for(const job of jobs){
  const input=path.join('C:/Users/gucci/Downloads',job.input);
  const base=await sharp(input).removeAlpha().raw().toBuffer({resolveWithObject:true});
  const original=Buffer.from(base.data);const touched=new Uint8Array(base.info.width*base.info.height);
  for(const face of job.faces){
   const h=transform(face.target,face.source);
   const xs=face.target.map(p=>p[0]),ys=face.target.map(p=>p[1]);
   for(let y=Math.floor(Math.min(...ys));y<=Math.ceil(Math.max(...ys));y++)for(let x=Math.floor(Math.min(...xs));x<=Math.ceil(Math.max(...xs));x++){
    if(job.preserve.some(p=>inside(x+.5,y+.5,p)))continue;
    let coverage=0;for(const dy of [.25,.75])for(const dx of [.25,.75])if(inside(x+dx,y+dy,face.target))coverage+=.25;
    if(!coverage)continue;
    const z=h[6]*(x+.5)+h[7]*(y+.5)+1,u=(h[0]*(x+.5)+h[1]*(y+.5)+h[2])/z,v=(h[3]*(x+.5)+h[4]*(y+.5)+h[5])/z;
    const sx=Math.floor(u),sy=Math.floor(v),fx=u-sx,fy=v-sy;
    if(sx<0||sy<0||sx+1>=src.info.width||sy+1>=src.info.height)throw Error('Source sample outside photograph');
    const index=(y*base.info.width+x)*3;
    for(let c=0;c<3;c++){
     const at=(xx,yy)=>src.data[(yy*src.info.width+xx)*3+c];
     const sample=at(sx,sy)*(1-fx)*(1-fy)+at(sx+1,sy)*fx*(1-fy)+at(sx,sy+1)*(1-fx)*fy+at(sx+1,sy+1)*fx*fy;
     base.data[index+c]=Math.round(sample*coverage+base.data[index+c]*(1-coverage));
    }
    touched[y*base.info.width+x]=1;
   }
  }
  let changed=0,outside=0;for(let p=0;p<touched.length;p++){const i=p*3;if(base.data[i]!==original[i]||base.data[i+1]!==original[i+1]||base.data[i+2]!==original[i+2]){changed++;if(!touched[p])outside++;}}
  if(outside)throw Error('Unexpected changes outside carton mask');
  await sharp(base.data,{raw:base.info}).png().toFile(path.join(out,job.output));
  report.push({input,output:job.output,width:base.info.width,height:base.info.height,changedPixels:changed,changedOutsidePackage:outside,faces:job.faces,preservedForeground:job.preserve});
 }
 await fs.writeFile(path.join(out,'composite-record.json'),JSON.stringify({method:'Perspective mapping of authentic photograph; bilinear resampling; original foreground preserved. No AI image generation.',source:'dist/assets/product-cutout-v7.png',jobs:report},null,2));
 console.log(JSON.stringify(report.map(({output,width,height,changedOutsidePackage})=>({output,width,height,changedOutsidePackage})),null,2));
})();
