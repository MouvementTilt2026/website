import writeXlsxFile from 'write-excel-file/browser';
import type { Sheet, Workbook } from '../../application/robustasso/workbooks';

const toRows = ({ rows }: Sheet) => {
  const header = Object.keys(rows[0] ?? {});
  return [header, ...rows.map((row) => header.map((key) => row[key]!))];
};

export const saveWorkbook = ({ fileName, sheets }: Workbook) =>
  writeXlsxFile(
    sheets.map((sheet) => ({
      sheet: sheet.name,
      data: toRows(sheet),
      columns: sheet.columnWidths.map((width) => ({ width })),
    })),
  ).toFile(fileName);
