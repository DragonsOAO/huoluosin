const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, 'dist');
http.createServer((req,res)=>{
  const file = path.resolve(root, '.' + decodeURIComponent(req.url.split('?')[0] === '/' ? '/index.html' : req.url.split('?')[0]));
  if (!file.startsWith(root + path.sep)) {res.writeHead(403);res.end();return;}
  if(path.extname(file).toLowerCase()==='.mp4'){
    fs.stat(file,(err,stat)=>{
      if(err){res.writeHead(404);res.end('Not found');return;}
      res.setHeader('Content-Type','video/mp4');res.setHeader('Accept-Ranges','bytes');
      const match=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range||'');
      const start=match?Number(match[1]):0,end=match&&match[2]?Math.min(Number(match[2]),stat.size-1):stat.size-1;
      if(start>end||start>=stat.size){res.writeHead(416,{'Content-Range':'bytes */'+stat.size});res.end();return;}
      res.setHeader('Content-Length',end-start+1);
      if(match)res.writeHead(206,{'Content-Range':`bytes ${start}-${end}/${stat.size}`});
      if(req.method==='HEAD'){res.end();return;}
      fs.createReadStream(file,{start,end}).pipe(res);
    });return;
  }
  fs.readFile(file,(err,data)=>{if(err){res.writeHead(404);res.end('Not found');return;}res.setHeader('Content-Type',({'.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8'})[path.extname(file)]||'text/html; charset=utf-8');res.end(data);});
}).listen(4173,'127.0.0.1',()=>console.log('Local preview: http://127.0.0.1:4173'));
