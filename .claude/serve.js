// Minimal static server for local preview only (not deployed).
const http=require('http'),fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..');
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp'};
http.createServer((req,res)=>{
  let p=decodeURIComponent(req.url.split('?')[0]); if(p.endsWith('/')) p+='index.html';
  const f=path.join(root,p); if(!f.startsWith(root)){res.writeHead(403);return res.end();}
  fs.readFile(f,(e,b)=>{ if(e){res.writeHead(404);return res.end('404');} res.writeHead(200,{'Cache-Control':'no-store','Content-Type':types[path.extname(f)]||'application/octet-stream'}); res.end(b); });
}).listen(+process.env.PORT||5173,'127.0.0.1');
