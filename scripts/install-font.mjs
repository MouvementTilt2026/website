import { existsSync, writeFileSync } from 'node:fs';

const target = 'src/assets/fonts/esrebondgrotesque.woff';
const encoded = process.env['ES_REBOND_FONT_BASE64'];

if (encoded) {
  writeFileSync(target, Buffer.from(encoded, 'base64'));
} else if (!existsSync(target)) {
  const message = `Missing font ${target}: set ES_REBOND_FONT_BASE64 or copy the file.`;
  if (process.env['REQUIRE_FONT'] === 'true') throw new Error(message);
  console.warn(message);
}
