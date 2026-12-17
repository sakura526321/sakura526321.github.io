import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';

// Build one seekable file from the ordered source parts. Never publish a partial video.
const parts = Array.from({length:18}, (_,i) =>
  readFileSync('media/banner/'+String(i).padStart(2,'0')+'.part'));
const video = Buffer.concat(parts);
const checksum = createHash('sha256').update(video).digest('hex');
if (checksum !== '6d0b088d8a438e9ce146418b6e2c972f2a9e87a9f955d29d3b09e311e231626f') {
  throw new Error('Invalid homepage video checksum');
}
writeFileSync('public/sakura-intro/banner.mp4', video);
