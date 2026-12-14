'use strict';

const csvTools = (() => {
  const limit = 20 * 1024 * 1024;
  const bom = Uint8Array.of(239, 187, 191);
  const hasBom = bytes => bom.every((b, i) => bytes[i] === b);

  function inspect(bytes) {
    if (bytes.length > limit) throw Error('size');
    if (bytes.includes(0)) throw Error('binary');
    let text;
    try {
      text = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
    } catch {
      throw Error('encoding');
    }
    if (!text.trim()) throw Error('empty');
    if (hasBom(bytes.subarray(3)) && hasBom(bytes)) throw Error('double');
    return { text, marked: hasBom(bytes) };
  }

  // Preserve the original bytes, including CRLF, embedded newlines and quotes.
  function excelCopy(bytes) {
    if (inspect(bytes).marked) return bytes.slice();
    const copy = new Uint8Array(bytes.length + 3);
    copy.set(bom);
    copy.set(bytes, 3);
    return copy;
  }

  // Bounded preview only. Never serialize these cells to generate the download.
  function preview(text, sep = ',') {
    const rows = [];
    let quoted = false, cell = '', row = [];
    for (let i = 0; i < text.length && i < 65536; i++) {
      const ch = text[i];
      if (quoted && ch === '"' && text[i+1] === '"') {
        cell += '"';
        i++;
      } else if (ch === '"' && (quoted || !cell)) {
        quoted = !quoted;
      } else if (!quoted && (ch === sep || ch === '\r' || ch === '\n')) {
        if (row.length < 12) row.push(cell);
        cell = '';
        if (ch !== sep) {
          rows.push(row);
          if (rows.length === 8) return rows;
          row = [];
          if (ch === '\r' && text[i+1] === '\n') i++;
        }
      } else {
        cell += ch;
      }
    }
    if (cell || row.length || quoted || text.endsWith('"')) {
      if (row.length < 12) row.push(cell);
      rows.push(row);
    }
    return rows;
  }
  return { inspect, excelCopy, preview, limit };
})();
if (typeof module !== 'undefined') module.exports = csvTools;
