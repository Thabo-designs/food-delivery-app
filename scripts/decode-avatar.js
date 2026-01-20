const fs = require('fs');
const path = require('path');

const inPath = path.join(process.cwd(), 'assets', 'avatar-pics', 'avatar.jpg');
if (!fs.existsSync(inPath)) {
  console.error('Input file not found:', inPath);
  process.exit(1);
}
const data = fs.readFileSync(inPath, 'utf8').trim();
const match = data.match(/^data:image\/(?:jpeg|jpg);base64,(.*)$/i);
if (!match) {
  console.error('No base64 data URI found in', inPath);
  process.exit(1);
}
const buf = Buffer.from(match[1], 'base64');
fs.writeFileSync(inPath, buf);
console.log('Wrote binary JPEG to', inPath, 'size', buf.length);
