import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const url=readFileSync('index.html','utf8').match(/<video src="([^"]+)"/)[1];
for (const range of ['0-255','-256']) {
  const r=await fetch(url,{headers:{Range:'bytes='+range},redirect:'manual'});
  assert.equal(r.status,206,'Anonymous MP4 range request returned '+r.status+'. Verify the video is available before publishing.');
  assert.match(r.headers.get('content-type'),/^video\/mp4/);
  assert.equal((await r.arrayBuffer()).byteLength,256);
}
console.log('The hosted video is publicly seekable.');
