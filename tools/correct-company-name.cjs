const fs=require('node:fs/promises');
const path=require('node:path');
const sharp=require('../.cache/site-tools/node_modules/sharp');
const root=path.resolve(__dirname,'..');
(async()=>{
 const input=path.join(root,'output/package-photo-v94/日常保養規格_原圖包裝.png');
 const {data,info}=await sharp(input).raw().toBuffer({resolveWithObject:true});
 // Replace only the erroneous second character 辰 with 宸. Preserve the other text.
 const left=289,top=3465,width=44,height=48;
 for(let y=top;y<top+height;y++)for(let x=left;x<left+width;x++)for(let c=0;c<3;c++){
  const a=data[((top-1)*info.width+x)*3+c],b=data[((top+height)*info.width+x)*3+c];
  data[(y*info.width+x)*3+c]=Math.round(a+(b-a)*(y-top+1)/(height+1));
 }
 const text=Buffer.from('<svg width="44" height="48" xmlns="http://www.w3.org/2000/svg"><text x="0" y="40" font-family="Noto Sans TC" font-size="40" font-weight="700" fill="#252e31">宸</text></svg>');
 const output=path.join(root,'output/company-name-v97');await fs.mkdir(output,{recursive:true});
 await sharp(data,{raw:info}).composite([{input:text,left,top}]).png().toFile(path.join(output,'日常保養規格_公司名更正.png'));
})();
