// 渲染代码版视频：在仓库根目录运行 node video/server.js，打开 http://localhost:8799/video/
// 页面就绪后在控制台执行 __render('promo.mp4')，文件保存到 video/out/
const http = require('http'), fs = require('fs'), path = require('path');
const out = path.join(__dirname, 'out'), T = { '.js': 'text/javascript', '.html': 'text/html' };
http.createServer((q, r) => {
  const u = new URL(q.url, 'http://x');
  if (q.method === 'POST' && u.pathname === '/save') {
    const c = []; q.on('data', x => c.push(x)); q.on('end', () => { fs.mkdirSync(out, { recursive: true }); const n = path.basename(u.searchParams.get('name') || 'out.bin'); fs.writeFileSync(path.join(out, n), Buffer.concat(c)); r.end('ok ' + n); }); return;
  }
  const game = u.pathname === '/', f = game ? path.join(__dirname, '..', 'index.html') : path.join(__dirname, u.pathname === '/video/' ? 'index.html' : path.basename(u.pathname));
  fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { 'Content-Type': (T[path.extname(f)] || 'application/octet-stream') + '; charset=utf-8' }); r.end(e ? '' : d); });
}).listen(process.env.PORT || 8799, '127.0.0.1', () => console.log('ready'));
