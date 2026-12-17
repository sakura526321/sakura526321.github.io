import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';

// Build one seekable file from the ordered source parts. Never publish a partial video.
const parts = Array.from({length:51}, (_,i) =>
  readFileSync('media/banner/'+String(i).padStart(2,'0')+'.part'));
const video = Buffer.concat(parts);
const checksum = createHash('sha256').update(video).digest('hex');
if (checksum !== '00c44812f6d5b7f9113c63b8f4b26ed84d6d9d07485072b744d9163333d00409') {
  throw new Error('Invalid homepage video checksum');
}
writeFileSync('public/sakura-intro/banner.mp4', video);
