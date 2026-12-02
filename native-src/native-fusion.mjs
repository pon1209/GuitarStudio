import {label as btcLabel,CLASSES} from './btc-core.mjs';
import {LABELS} from './crema-core.mjs';
import Practice from './practice-core.js';
import {fusionFactory} from './fusion-160-core.mjs';
const vocab=[...new Set(Array.from({length:CLASSES},(_,i)=>Practice.normalize(btcLabel(i))))];
const maps=[Array.from({length:CLASSES},(_,i)=>vocab.indexOf(Practice.normalize(btcLabel(i)))),LABELS.map(l=>vocab.indexOf(Practice.normalize(l)))];
export const fuseNative=fusionFactory(vocab,maps,CLASSES).fuse;
