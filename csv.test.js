const test = require('node:test');
const assert = require('node:assert/strict');
const { inspect, preview, excelCopy, limit } = require('./csv.js');
const bytes = s => new TextEncoder().encode(s);

test('Vietnamese, whitespace, line endings and quotes survive byte-for-byte', () => {
  const raw = bytes('Tên,Giá\r\n"Trà, sen",45\r\n');
  const copy = excelCopy(raw);
  assert.deepEqual(copy.slice(0,3), Uint8Array.of(239,187,191));
  assert.deepEqual(copy.slice(3), raw);
  assert.equal(inspect(raw).marked, false);
});
test('BOM is idempotent', () => {
  const src = bytes('\uFEFFĐà Nẵng');
  assert.deepEqual(excelCopy(src), src);
  assert.equal(inspect(src).text, 'Đà Nẵng');
});
for (const [error, data] of Object.entries({
  binary: bytes('x\0y'), empty: bytes('\uFEFF '), encoding: Uint8Array.of(255),
  double: bytes('\uFEFF\uFEFFabc'), size: new Uint8Array(limit + 1)
})) test('rejects ' + error, () => assert.throws(() => excelCopy(data), {message:error}));
test('quoted cells, CRLF, empty cells and escaped double quotes', () => {
  assert.deepEqual(preview('a;"b;c";\r\n"1\n2";"a""b";3',';'),
    [['a','b;c',''],['1\n2','a"b','3']]);
});
test('preview is bounded', () => {
  const rows = preview(('a,'.repeat(100)+'\n').repeat(100));
  assert.equal(rows.length, 8);
  assert.equal(rows[0].length, 12);
});
test('tab separator and empty quoted field', () => {
  assert.deepEqual(preview('a\t""','\t'), [['a','']]);
});
