// Older versions bundled these three manuals. Remove only obsolete assets.
import { rm } from 'node:fs/promises';
for (const lang of ['es', 'en', 'ja']) {
  await rm(new URL(`../frontend/help/manual-${lang}.pdf`, import.meta.url), { force: true });
}
console.log('Legacy help PDFs removed (if present).');
