import {createServer} from 'node:http';
import {readFileSync, createReadStream, statSync} from 'node:fs';
const file=process.argv[2] || 'webinar.mp4';
const pages = new Map([
  ['/','text/html; charset=utf-8'],
  ['/style.css','text/css; charset=utf-8'],
  ['/replay/summit.webp','image/webp'],
  ['/images/ronnie-barnard-hero.png','image/png'],
  ['/replay/consulting-lockup.webp','image/webp']
]);
const size=statSync(file,{throwIfNoEntry:false})?.size;
if (!size) console.log('No local MP4 supplied. Using the hosted video.');
createServer((req,res)=>{
  if (!['GET','HEAD'].includes(req.method)) return res.writeHead(405).end();
  const path = new URL(req.url,'http://localhost').pathname;
  if (path==='/webinar.mp4' && size) {
    let start=0,end=size-1;
    if (req.headers.range) {
      const range=/^bytes=(\d*)-(\d*)$/.exec(req.headers.range);
      const invalid=()=>res.writeHead(416,{'Content-Range':'bytes */'+size}).end();
      if (!range || (!range[1]&&!range[2])) return invalid();
      if (!range[1]) start=Math.max(0,size-Number(range[2]));
      else {
        start=Number(range[1]);
        if (range[2]) end=Math.min(end,Number(range[2]));
      }
      if(start>end) return invalid();
      res.statusCode=206;
      res.setHeader('Content-Range','bytes '+start+'-'+end+'/'+size);
    }
    res.setHeader('Content-Type','video/mp4');
    res.setHeader('Content-Length', end-start+1);
    res.setHeader('Accept-Ranges','bytes');
    if(req.method==='HEAD') return res.end();
    const stream=createReadStream(file,{start,end});
    res.once('close',()=>stream.destroy());
    stream.once('error',()=>res.destroy());
    return stream.pipe(res);
  }
  if (!pages.has(path)) return res.writeHead(404).end();
  res.setHeader('Content-Type',pages.get(path));
  res.setHeader('Content-Security-Policy',"form-action 'none'");
  if (path!=='/') return res.end(readFileSync('.'+path));
  const html=readFileSync('index.html','utf8');
  res.end(size ? html.replace(/https:\/\/[^"]+\/webinar\.mp4/, '/webinar.mp4') : html);
}).listen(4180,'127.0.0.1',()=>console.log('Preview http://127.0.0.1:4180/'));
