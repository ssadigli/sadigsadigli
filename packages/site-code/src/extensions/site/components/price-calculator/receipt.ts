export type ReceiptRow = { name: string; value: string };

export type ReceiptData = {
  title: string;
  numberLabel: string;
  dateLabel: string;
  sellerName: string;
  sellerRole: string;
  rows: Array<ReceiptRow>;
  subtotalLabel: string;
  subtotalText: string;
  discountLabel: string;
  discountText: string;
  totalLabel: string;
  totalText: string;
  note: string;
  footer: string;
  fileName: string;
};

const PAGE_WIDTH = 1240;
const PAGE_HEIGHT = 1754;
const MARGIN = 90;
const FONT = 'Inter, "Segoe UI", Arial, sans-serif';

const two = (value: number): string => String(value).padStart(2, '0');

const fit = (ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string => {
  if (ctx.measureText(text).width <= maxWidth) return text;
  let trimmed = text;
  while (trimmed.length > 1 && ctx.measureText(`${trimmed}\u2026`).width > maxWidth) {
    trimmed = trimmed.slice(0, -1);
  }
  return `${trimmed}\u2026`;
};

const dataUrlToBytes = (dataUrl: string): Uint8Array => {
  const binary = atob(dataUrl.split(',')[1] ?? '');
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }
  return bytes;
};

// One A4 page that holds the receipt picture (JPEG), so any character is drawn correctly.
const buildPdf = (jpeg: Uint8Array, width: number, height: number): Uint8Array => {
  const encoder = new TextEncoder();
  const parts: Array<Uint8Array> = [];
  const offsets: Array<number> = [];
  let length = 0;
  const push = (chunk: Uint8Array | string): void => {
    const bytes = typeof chunk === 'string' ? encoder.encode(chunk) : chunk;
    parts.push(bytes);
    length += bytes.length;
  };
  const object = (number: number, body: string, stream?: Uint8Array): void => {
    offsets[number] = length;
    push(`${number} 0 obj\n${body}`);
    if (stream) {
      push('\nstream\n');
      push(stream);
      push('\nendstream');
    }
    push('\nendobj\n');
  };

  push('%PDF-1.4\n');
  object(1, '<< /Type /Catalog /Pages 2 0 R >>');
  object(2, '<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
  object(3, '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>');
  object(
    4,
    `<< /Type /XObject /Subtype /Image /Width ${width} /Height ${height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>`,
    jpeg,
  );
  const content = 'q 595 0 0 842 0 0 cm /Im0 Do Q';
  object(5, `<< /Length ${content.length} >>`, encoder.encode(content));

  const xrefStart = length;
  let xref = 'xref\n0 6\n0000000000 65535 f \n';
  for (let number = 1; number <= 5; number += 1) {
    xref += `${String(offsets[number]).padStart(10, '0')} 00000 n \n`;
  }
  push(xref);
  push(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`);

  const result = new Uint8Array(length);
  let position = 0;
  parts.forEach((part) => {
    result.set(part, position);
    position += part.length;
  });
  return result;
};

const drawReceipt = (doc: Document, data: ReceiptData, number: string, dateText: string): string => {
  const canvas = doc.createElement('canvas');
  canvas.width = PAGE_WIDTH;
  canvas.height = PAGE_HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, PAGE_WIDTH, PAGE_HEIGHT);

  ctx.fillStyle = '#0F172A';
  ctx.fillRect(0, 0, PAGE_WIDTH, 220);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.fillStyle = '#ffffff';
  ctx.font = `700 54px ${FONT}`;
  ctx.fillText(data.sellerName, MARGIN, 110);
  ctx.fillStyle = '#A5B4FC';
  ctx.font = `400 28px ${FONT}`;
  ctx.fillText(data.sellerRole, MARGIN, 160);

  ctx.fillStyle = '#0F172A';
  ctx.font = `700 46px ${FONT}`;
  ctx.fillText(data.title, MARGIN, 330);
  ctx.fillStyle = '#64748B';
  ctx.font = `400 28px ${FONT}`;
  ctx.fillText(`${data.numberLabel}: ${number}`, MARGIN, 385);
  ctx.fillText(`${data.dateLabel}: ${dateText}`, MARGIN, 430);

  const step = data.rows.length > 12 ? 50 : 62;
  let y = 520;
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 2;
  data.rows.forEach((row) => {
    ctx.textAlign = 'left';
    ctx.fillStyle = '#334155';
    ctx.font = `400 30px ${FONT}`;
    ctx.fillText(fit(ctx, row.name, PAGE_WIDTH - 2 * MARGIN - 340), MARGIN, y);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#0F172A';
    ctx.font = `600 30px ${FONT}`;
    ctx.fillText(row.value, PAGE_WIDTH - MARGIN, y);
    ctx.beginPath();
    ctx.moveTo(MARGIN, y + 20);
    ctx.lineTo(PAGE_WIDTH - MARGIN, y + 20);
    ctx.stroke();
    y += step;
  });

  y += 30;
  const totalLine = (label: string, value: string, size: number, weight: number, color: string): void => {
    ctx.fillStyle = color;
    ctx.font = `${weight} ${size}px ${FONT}`;
    ctx.textAlign = 'left';
    ctx.fillText(label, MARGIN, y);
    ctx.textAlign = 'right';
    ctx.fillText(value, PAGE_WIDTH - MARGIN, y);
    y += size + 26;
  };
  totalLine(data.subtotalLabel, data.subtotalText, 30, 400, '#64748B');
  totalLine(data.discountLabel, data.discountText, 30, 400, '#64748B');
  totalLine(data.totalLabel, data.totalText, 44, 700, '#0F172A');

  ctx.textAlign = 'left';
  ctx.fillStyle = '#64748B';
  ctx.font = `400 26px ${FONT}`;
  ctx.fillText(fit(ctx, data.note, PAGE_WIDTH - 2 * MARGIN), MARGIN, y + 10);

  ctx.fillStyle = '#94A3B8';
  ctx.font = `400 24px ${FONT}`;
  ctx.fillText(fit(ctx, data.footer, PAGE_WIDTH - 2 * MARGIN), MARGIN, PAGE_HEIGHT - 90);

  return canvas.toDataURL('image/jpeg', 0.92);
};

export const downloadReceipt = (doc: Document, data: ReceiptData): void => {
  const now = new Date();
  const stamp = `${now.getFullYear()}${two(now.getMonth() + 1)}${two(now.getDate())}-${two(now.getHours())}${two(now.getMinutes())}`;
  const dateText = `${two(now.getDate())}.${two(now.getMonth() + 1)}.${now.getFullYear()} ${two(now.getHours())}:${two(now.getMinutes())}`;
  const dataUrl = drawReceipt(doc, data, stamp, dateText);
  if (!dataUrl) return;

  const pdf = buildPdf(dataUrlToBytes(dataUrl), PAGE_WIDTH, PAGE_HEIGHT);
  const view = doc.defaultView ?? window;
  const url = view.URL.createObjectURL(new Blob([new Uint8Array(pdf)], { type: 'application/pdf' }));
  const link = doc.createElement('a');
  link.href = url;
  link.download = `${data.fileName}-${stamp}.pdf`;
  doc.body.appendChild(link);
  link.click();
  link.remove();
  view.setTimeout(() => view.URL.revokeObjectURL(url), 5000);
};
