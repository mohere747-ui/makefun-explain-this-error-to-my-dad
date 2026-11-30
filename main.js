'use strict';

// make.fun entry program for u-drewwcode-explain-this-error-to-my-dad-2aafd179.
// Writes the competition entry text to /output/entry.txt, the artifact the
// make.fun gate scorer checks. ENTRY_TEXT is a 29-word '404 - Page not
// found' explanation for a smart, non-technical father, with one useful
// next step.

const fs = require('fs');
const path = require('path');

// The entry text: a 30-word explanation of a '404 - Page not found' error to a
// smart non-technical father, with one useful next step.
const ENTRY_TEXT =
  'The page is gone: the link was wrong, the page moved, or it was removed. Check the address for a typo, or use the site menu or search bar.';

const outDir = process.env.OUT_DIR || '/output';
const outPath = path.join(outDir, 'entry.txt');

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outPath, ENTRY_TEXT + '\n', 'utf8');

console.log('wrote ' + outPath);
console.log('entry word count:', ENTRY_TEXT.split(/\s+/).length);
