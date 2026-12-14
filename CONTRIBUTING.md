# Contributing to CSV Tiếng Việt

Vietnamese and English are welcome. Bạn có thể góp ý bằng tiếng Việt.

## Reproduce a problem / Báo lỗi

[Report a bug / Báo lỗi](https://github.com/kentomomota1412-beep/csv-tieng-viet/issues/new?title=Bug%3A%20&body=Browser%20and%20version%20%2F%20Tr%C3%ACnh%20duy%E1%BB%87t%20v%C3%A0%20phi%C3%AAn%20b%E1%BA%A3n%0A%0ASeparator%20and%20synthetic%20sample%20%2F%20D%E1%BA%A5u%20t%C3%A1ch%20v%C3%A0%20d%E1%BB%AF%20li%E1%BB%87u%20gi%E1%BA%A3%0A%0ASteps%20%2F%20C%C3%A1c%20b%C6%B0%E1%BB%9Bc%20th%E1%BB%AD%0A%0AExpected%20%2F%20Mong%20%C4%91%E1%BB%A3i%0A%0AActual%20%2F%20Th%E1%BB%B1c%20t%E1%BA%BF%0A%0APlease%20remove%20private%20data.%20Vui%20l%C3%B2ng%20b%E1%BB%8F%20d%E1%BB%AF%20li%E1%BB%87u%20ri%C3%AAng%20t%C6%B0.)

1. Try the [demo](https://kentomomota1412-beep.github.io/csv-tieng-viet/) with the built-in sample or open index.html locally.
2. Include your browser version, chosen delimiter, expected cell values and actual preview.
3. For export differences, report the first few bytes of a synthetic example. A single UTF-8 BOM is EF BB BF.

Use invented data. Do not attach customer files, credentials or private paths. Chỉ dùng dữ liệu giả và xóa thông tin riêng tư trước khi gửi.

## Make a change

1. Fork the repository and create a branch from `main`. Keep the change focused on one behavior.
2. Use a current Node.js LTS release. No dependency installation is required.
3. Add a regression case in `csv.test.js` and run `node --test csv.test.js` from the project root.
4. Open index.html and try the sample in both languages. Verify the quoted comma stays inside one cell. Check that an invalid file hides the previous download. Preserve all original bytes after the optional BOM.
5. Open a pull request with the problem, change, verification steps and any remaining limitations. Link a related issue if one exists.

For documentation changes, open the relevant links and follow the example from a clean checkout. The project uses the [MIT license](LICENSE).
