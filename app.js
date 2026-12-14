'use strict';
const byId = id => document.getElementById(id);
const messages = {
  headline: ['Mở CSV tiếng Việt trong Excel', 'Open Vietnamese CSV files in Excel'],
  intro: ['Kiểm tra UTF-8 và tải bản sao có dấu nhận diện BOM. Tệp gốc được giữ nguyên trên máy bạn.', 'Check UTF-8 and download a copy with a byte order mark (BOM). Your original stays on your device.'],
  pick: ['Chọn tệp', 'Choose a file'], demo: ['Thử dữ liệu mẫu', 'Try a sample'],
  help: ['Hoặc thả một tệp CSV / TSV vào đây · Tối đa 20 MiB · Xử lý trên máy', 'Or drop one CSV / TSV here · Up to 20 MiB · Local processing'],
  sepLabel: ['Dấu tách cột', 'Preview separator'], download: ['Tải bản sao', 'Download copy'],
  note: ['Xem trước tối đa 8 hàng, 12 cột và 65.536 đơn vị mã. Chọn dấu tách chỉ thay đổi bản xem trước.', 'Preview limited to 8 rows, 12 columns and 65,536 code units. The separator only affects the preview.'],
  foot: ['Chỉ mở tệp từ nguồn tin cậy trong Excel. Công cụ giữ nguyên cả công thức, không sửa văn bản đã hỏng và không kiểm soát cách Excel đọc ngày hoặc số 0 ở đầu.', 'Only open trusted files in Excel. Formulas are preserved. This tool cannot recover corrupted text or control how Excel interprets dates or leading zeros.'],
  lang:['English','Tiếng Việt'], marked:['Đã có BOM · Sao chép nguyên bản','BOM present · Exact copy'],
  ready:['UTF-8 hợp lệ · Bản sao sẽ có BOM','Valid UTF-8 · BOM will be added'],
  size:['Tệp vượt quá 20 MiB.','File exceeds 20 MiB.'],
  empty:['Tệp không có dữ liệu.','No data found.'],
  encoding:['Tệp không phải UTF-8 hợp lệ. Hãy xuất lại ở dạng UTF-8.','Invalid UTF-8. Export the file as UTF-8 first.'],
  binary:['Có byte NUL. Hãy kiểm tra tệp nhị phân hoặc UTF-16.','NUL byte detected. Check for binary data or UTF-16.'],
  double:['Có nhiều BOM liên tiếp. Hãy kiểm tra tệp nguồn.','Multiple BOMs. Check the source.'],
  type:['Chọn một tệp .csv hoặc .tsv.','Choose one .csv or .tsv file.'],
  failed:['Không đọc được tệp.','Could not read this file.']
};
let language = 0, ticket = 0, url, statusKey, name, text;
const tr = key => messages[key][language];
function render() {
  document.documentElement.lang = language ? 'en' : 'vi';
  for (const id of Object.keys(messages)) {
    if (byId(id)) byId(id).textContent = tr(id);
  }
  byId('status').textContent = statusKey ? name + ' · ' + tr(statusKey) : '';
}
function draw() {
  const grid = byId('grid');
  grid.replaceChildren();
  const sep = byId('sep').value;
  csvTools.preview(text, sep === 'tab' ? '\t' : sep).forEach((row, i) => {
    const tr = grid.insertRow();
    for (const value of row) {
      const cell = document.createElement(i ? 'td' : 'th');
      cell.textContent = value.length > 200 ? value.slice(0,200) + '…' : value;
      tr.append(cell);
    }
  });
}
async function loadFile(file) {
  const id = ++ticket;
  if (url) URL.revokeObjectURL(url);
  byId('result').hidden = true;
  byId('grid').replaceChildren();
  text = '';
  name = file?.name || '';
  statusKey = '';
  render();
  try {
    if (!/\.(csv|tsv)$/i.test(name)) throw Error('type');
    if (file.size > csvTools.limit) throw Error('size');
    const src = new Uint8Array(await file.arrayBuffer());
    if (id !== ticket) return;
    const data = csvTools.inspect(src);
    text = data.text;
    statusKey = data.marked ? 'marked' : 'ready';
    byId('sep').value = /\.tsv$/i.test(name) ? 'tab' : ',';
    draw();
    url = URL.createObjectURL(new Blob([csvTools.excelCopy(src)], {type:'application/octet-stream'}));
    byId('download').href = url;
    byId('download').download = name.replace(/\.(csv|tsv)$/i,'-excel.$1');
    byId('status').className = '';
    byId('result').hidden = false;
  } catch (e) {
    if (id !== ticket) return;
    statusKey = Object.hasOwn(messages, e.message) ? e.message : 'failed';
    byId('status').className = 'err';
  }
  render();
}
byId('lang').onclick = () => { language = 1 - language; render(); };
byId('pick').onclick = () => byId('file').click();
byId('file').onchange = e => {
  if (e.target.files.length) loadFile(e.target.files[0]);
  e.target.value = '';
};
byId('demo').onclick = () => loadFile(new File([
  'Mã,Tỉnh thành,Ghi chú\r\n01,Đà Nẵng,"Cà phê, sữa đá"\r\n02,Huế,Trà sen\r\n03,Hà Nội,Cốm làng Vòng'
], 'sample.csv'));
byId('sep').onchange = draw;
const zone = byId('zone');
zone.ondragover = e => { e.preventDefault(); zone.className = 'over'; };
zone.ondragleave = () => { zone.className = ''; };
zone.ondrop = e => {
  e.preventDefault();
  zone.className = '';
  loadFile(e.dataTransfer.files.length === 1 ? e.dataTransfer.files[0] : null);
};
render();
