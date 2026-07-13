import fs from 'node:fs';
import path from 'node:path';
import PDFDocument from 'pdfkit';

const directory = path.resolve('storage/pdfs');
const safe = (value) => String(value).replace(/[^a-z0-9_-]/gi, '_');

export async function createPdf({ filename, title, lines }) {
  fs.mkdirSync(directory, { recursive: true });
  const name = `${safe(filename)}.pdf`; const filePath = path.join(directory, name);
  await new Promise((resolve, reject) => { const doc = new PDFDocument(); const stream = fs.createWriteStream(filePath); doc.pipe(stream); doc.fontSize(22).text('NxtBiz'); doc.moveDown().fontSize(16).text(title); doc.moveDown(); lines.forEach((line) => doc.fontSize(11).text(line)); doc.end(); stream.on('finish', resolve); stream.on('error', reject); });
  return `/pdfs/${name}`;
}
