const { PDFDocument, StandardFonts, rgb } = require('pdf-lib');
const fs = require('fs');
(async () => {
for (const [name, n, c] of [['a.pdf', 3, rgb(0.2, 0.4, 0.9)], ['b.pdf', 2, rgb(0.9, 0.4, 0.1)]]) {
  const d = await PDFDocument.create(); const f = await d.embedFont(StandardFonts.HelveticaBold);
  for (let i = 1; i <= n; i++) { const p = d.addPage([595, 842]); p.drawRectangle({ x: 40, y: 600, width: 515, height: 200, color: c }); p.drawText(`${name} page ${i}`, { x: 60, y: 500, size: 48, font: f }); }
  fs.writeFileSync('/home/claude/fx/' + name, await d.save());
}
console.log('pdf ok');
})();
