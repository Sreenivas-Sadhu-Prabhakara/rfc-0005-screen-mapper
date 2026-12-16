import { parsePoints, mapPoints } from './core.mjs';
import './share.mjs';
const $ = id => document.getElementById(id);
const fixed = value => Number(value.toFixed(6)).toString();
let mapping = null;
function svg(tag, attrs) {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  return node;
}
function render() {
  try {
    mapping = mapPoints(parsePoints($('points').value), $('width').valueAsNumber, $('height').valueAsNumber, $('rotation').valueAsNumber);
    const r = mapping;
    $('error').textContent = ''; $('output').hidden = false;
    $('span').textContent = r.span; $('error-value').textContent = fixed(r.maxError);
    $('status').textContent = `${r.rows.length} points on a ${r.width} × ${r.height} display. Square margins: ${fixed(r.left)} horizontally, ${fixed(r.top)} vertically, in pixel intervals.`;
    $('rows').replaceChildren(...r.rows.map(point => {
      const tr = document.createElement('tr');
      for (const value of [point.index, `${fixed(point.x)}, ${fixed(point.y)}`, `${point.pixelX}, ${point.pixelY}`, fixed(point.error)]) {
        const td = document.createElement('td'); td.textContent = value; tr.append(td);
      }
      return tr;
    }));
    const stroke = Math.max(r.width, r.height) / 300, padding = 3 * stroke;
    $('preview').setAttribute('viewBox', `${-padding} ${-padding} ${r.width - 1 + padding * 2} ${r.height - 1 + padding * 2}`);
    const title = svg('title', { id: 'preview-title' });
    title.textContent = `${r.rows.length} connected points on a ${r.width} by ${r.height} pixel display. Pixel positions and rounding errors are in the following table.`;
    $('preview').replaceChildren(title,
      svg('rect', { x: 0, y: 0, width: r.width - 1, height: r.height - 1, fill: '#fffef9', stroke: '#9ca99d', 'stroke-width': stroke / 2 }),
      svg('rect', { x: r.left, y: r.top, width: r.span, height: r.span, fill: '#e4eee3', stroke: '#758a76', 'stroke-width': stroke / 2 }),
      svg('polyline', { points: r.rows.map(p => `${p.exactX},${p.exactY}`).join(' '), fill: 'none', stroke: '#147b59', 'stroke-width': stroke }),
      ...r.rows.map(p => svg('circle', { cx: p.pixelX, cy: p.pixelY, r: stroke * 1.8, fill: '#a8401f' })));
  } catch (error) { mapping = null; $('error').textContent = error.message; $('output').hidden = true; }
}
for (const id of ['points', 'width', 'height', 'rotation']) $(id).addEventListener('input', render);
function size(width, height) { $('width').value = width; $('height').value = height; render(); }
$('small').addEventListener('click', () => size(12, 8));
$('large').addEventListener('click', () => size(640, 480));
$('example').addEventListener('click', () => {
  $('points').value = '0,0.8\n0.8,0\n0,-0.8\n-0.8,0\n0,0.8'; $('rotation').value = 0; size(640, 480);
});
$('download').addEventListener('click', () => {
  if (!mapping) return;
  const blob = new Blob([JSON.stringify({ model: 'Original educational mapping inspired by RFC 5; not DEL output.', source: 'https://www.rfc-editor.org/rfc/rfc5.txt', rotationRadians: $('rotation').valueAsNumber, ...mapping }, null, 2) + '\n'], { type: 'application/json' });
  const url = URL.createObjectURL(blob), link = document.createElement('a');
  link.href = url; link.download = 'logical-screen-mapping.json'; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
});
render();
