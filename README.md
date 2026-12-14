# CSV Tiếng Việt

**Check UTF-8, preview a CSV and save an Excel-friendly copy offline.**  
Kiểm tra dấu tiếng Việt trước khi mở CSV trong Excel. Tệp được xử lý ngay trong trình duyệt trên máy bạn.

[Download ZIP](https://github.com/kentomomota1412-beep/csv-tieng-viet/archive/refs/heads/main.zip) · [Example CSV](sample.csv) · [Report a bug](https://github.com/kentomomota1412-beep/csv-tieng-viet/issues)

## Dùng thử trong một phút

1. Tải ZIP, giải nén toàn bộ và mở **index.html** bằng Chrome, Edge hoặc Firefox bản mới.
2. Chọn **Thử dữ liệu mẫu**. Kiểm tra ô `Cà phê, sữa đá` vẫn nằm trong một cột và chữ `Đà Nẵng` hiển thị đúng.
3. Chọn tệp CSV hoặc TSV của bạn. Đổi dấu tách ở bản xem trước nếu tệp dùng dấu chấm phẩy.
4. Nhấn **Tải bản sao**. Mở tệp có đuôi `-excel.csv` hoặc `-excel.tsv` và kiểm tra lại dữ liệu.

Nếu Excel tự đổi mã 01 thành số 1, hãy dùng chức năng nhập dữ liệu của Excel và chọn kiểu văn bản cho cột đó. Công cụ chỉ xử lý dấu nhận diện UTF-8.

## What changes?

Unzip the project, open **index.html**, choose **English**, then try the sample. No server, build step, tracking or package installation. The files must stay together.

| Input | Output |
| --- | --- |
| Valid UTF-8 without a byte order mark | Prefix the original bytes with `EF BB BF` |
| UTF-8 with one BOM | Byte-for-byte copy |
| Invalid UTF-8, NUL bytes, repeated BOM, blank file or over 20 MiB | No download |

[Microsoft's Excel guidance](https://support.microsoft.com/en-us/excel/opening-csv-utf-8-files-correctly-in-excel) explains why a BOM can help. The preview assumes the first row is a header and shows up to 8 rows, 12 columns and 65,536 UTF-16 code units. Long cells are abbreviated. The separator setting only affects the preview.

The tool does not repair previously corrupted text, validate every CSV dialect, convert legacy encodings, or neutralize formulas. Only open spreadsheets from sources you trust. Dates, decimals, delimiters and leading zeros depend on your spreadsheet import settings.

## Development

Run `node --test csv.test.js` with Node.js 20+ from the repository folder. The tests use only Node built-ins. The byte handling and preview parser live in [csv.js](csv.js). The interface uses [app.js](app.js).

For bugs, include your browser, expected result, actual result and a **synthetic** two-row example. Please leave personal or confidential data out of issues. Contributions in Vietnamese or English are welcome. Include a regression test for parser changes.

[MIT License](LICENSE)
