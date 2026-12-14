# CSV Tiếng Việt

[![Tests](https://github.com/kentomomota1412-beep/csv-tieng-viet/actions/workflows/test.yml/badge.svg)](https://github.com/kentomomota1412-beep/csv-tieng-viet/actions/workflows/test.yml) · [Dùng thử / Live demo](https://kentomomota1412-beep.github.io/csv-tieng-viet/) · [v0.1.0](https://github.com/kentomomota1412-beep/csv-tieng-viet/releases/tag/v0.1.0) · [Contribute](CONTRIBUTING.md) · [Roadmap](ROADMAP.md)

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

[Report a bug / Báo lỗi](https://github.com/kentomomota1412-beep/csv-tieng-viet/issues/new?title=Bug%3A%20&body=Browser%20and%20version%20%2F%20Tr%C3%ACnh%20duy%E1%BB%87t%20v%C3%A0%20phi%C3%AAn%20b%E1%BA%A3n%0A%0ASeparator%20and%20synthetic%20sample%20%2F%20D%E1%BA%A5u%20t%C3%A1ch%20v%C3%A0%20d%E1%BB%AF%20li%E1%BB%87u%20gi%E1%BA%A3%0A%0ASteps%20%2F%20C%C3%A1c%20b%C6%B0%E1%BB%9Bc%20th%E1%BB%AD%0A%0AExpected%20%2F%20Mong%20%C4%91%E1%BB%A3i%0A%0AActual%20%2F%20Th%E1%BB%B1c%20t%E1%BA%BF%0A%0APlease%20remove%20private%20data.%20Vui%20l%C3%B2ng%20b%E1%BB%8F%20d%E1%BB%AF%20li%E1%BB%87u%20ri%C3%AAng%20t%C6%B0.) · [MIT License](LICENSE)
