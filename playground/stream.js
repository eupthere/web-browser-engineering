// Learn about stream

// No need to use net to create streams
// stream  → defines the abstraction (Readable / Writable / Duplex / Transform)
// net     → uses streams to represent TCP sockets
// http    → uses streams to represent request/response bodies
// fs      → uses streams to represent files
// zlib    → uses streams to represent compression

import { Writable } from 'node:stream';
import { Buffer } from 'node:buffer';

const writable = new Writable({
  highWaterMark: 16,
  write(chunk, encoding, callback) {
    setTimeout(callback, 100);
  },
});

writable.on('drain', () => {
  console.log('drain event emitted');
  console.log('writableLength on drain:', writable.writableLength);
});

const DATA = '1234567890abcdef';
console.log('data string:', DATA);
console.log('data bytes:', Buffer.byteLength(DATA, 'utf8'));

const ok = writable.write(DATA);

console.log('ok:', ok);
console.log('highWaterMark:', writable.writableHighWaterMark);
console.log('initial writableLength:', writable.writableLength);
