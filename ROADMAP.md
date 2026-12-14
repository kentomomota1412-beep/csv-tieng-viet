# CSV Tiếng Việt · Roadmap

These are proposed improvements. Priorities will depend on reproducible reports. Các hướng dưới đây sẽ được điều chỉnh theo phản hồi thực tế.

## v0.1.0

Offline preview, selectable delimiters and UTF-8 BOM export for CSV and TSV.

## Next experiments

- **Separator detection.** Compare comma, semicolon and tab using complete records. Test quoted commas, multiline fields and ties. Keep manual override and byte-identical export.
- **Preview limits.** Distinguish a truncated record from a malformed quote. Show a bilingual warning when the preview stops inside a quoted cell.
- **Excel import guide.** Collect reproducible examples of leading zeros, dates and regional separators. Document browser and spreadsheet versions used for each result.

## What would help?

Try a synthetic semicolon-delimited row containing a quoted comma. Tell us whether you could select the right delimiter without help.

[Report a bug / Báo lỗi](https://github.com/kentomomota1412-beep/csv-tieng-viet/issues/new?title=Bug%3A%20&body=Browser%20and%20version%20%2F%20Tr%C3%ACnh%20duy%E1%BB%87t%20v%C3%A0%20phi%C3%AAn%20b%E1%BA%A3n%0A%0ASeparator%20and%20synthetic%20sample%20%2F%20D%E1%BA%A5u%20t%C3%A1ch%20v%C3%A0%20d%E1%BB%AF%20li%E1%BB%87u%20gi%E1%BA%A3%0A%0ASteps%20%2F%20C%C3%A1c%20b%C6%B0%E1%BB%9Bc%20th%E1%BB%AD%0A%0AExpected%20%2F%20Mong%20%C4%91%E1%BB%A3i%0A%0AActual%20%2F%20Th%E1%BB%B1c%20t%E1%BA%BF%0A%0APlease%20remove%20private%20data.%20Vui%20l%C3%B2ng%20b%E1%BB%8F%20d%E1%BB%AF%20li%E1%BB%87u%20ri%C3%AAng%20t%C6%B0.) · [Suggest an improvement](https://github.com/kentomomota1412-beep/csv-tieng-viet/issues/new)
