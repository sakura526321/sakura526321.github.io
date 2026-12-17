import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';

// Build one seekable file from the ordered source parts. Never publish a partial video.
const parts = Array.from({length:48}, (_,i) =>
  readFileSync('media/banner/'+String(i).padStart(2,'0')+'.part'));
const video = Buffer.concat(parts);
const checksum = createHash('sha256').update(video).digest('hex');
if (checksum !== '436578e62894fe63a0ac902a0e8ed02c684ea2b26937d277d0694a07acbb9db8') {
  throw new Error('Invalid homepage video checksum');
}
writeFileSync('public/sakura-intro/banner.mp4', video);
