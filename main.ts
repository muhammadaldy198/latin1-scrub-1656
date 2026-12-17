// Fastest log secret redactor, latin1 edition.
//
// Same exact semantics: three regex passes in brief order, keys,
// emails, cards. The speed change is the encoding: latin1 maps
// bytes 1:1 to code points, so decode and encode are table
// copies with no UTF-8 validation, and every non-sensitive byte
// round-trips exactly. No guard scans, no per-line work.

import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';

// One hidden input file; answer with the matching .out name.
const name = readdirSync('/input').find((f) => f.endsWith('.in'));
const text = readFileSync('/input/' + name, 'latin1')
  .replace(/(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, '[KEY]')
  .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[EMAIL]')
  .replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, '[CARD]');

// Write exactly the transformed bytes, nothing added.
mkdirSync('/output', { recursive: true });
writeFileSync('/output/' + name.slice(0, -3) + '.out', Buffer.from(text, 'latin1'));
