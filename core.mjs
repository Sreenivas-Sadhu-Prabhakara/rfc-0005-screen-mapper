function dimensions(width, height) {
  if (![width, height].every(n => Number.isInteger(n) && n >= 2 && n <= 8192)) {
    throw new RangeError('Width and height must be integers from 2 to 8,192 pixels.');
  }
  const span = Math.min(width - 1, height - 1);
  return { span, left: (width - 1 - span) / 2, top: (height - 1 - span) / 2 };
}

export function parsePoints(text) {
  if (typeof text !== 'string' || text.length > 10000) throw new RangeError('Use at most 10,000 characters.');
  const lines = text.trim() ? text.trim().split(/\r?\n/) : [];
  if (!lines.length || lines.length > 100) throw new RangeError('Enter 1 to 100 points, one x,y pair per line.');
  const numeric = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i;
  return lines.map((line, i) => {
    const parts = line.split(',').map(s => s.trim());
    if (parts.length !== 2 || parts.some(s => !numeric.test(s))) throw new TypeError(`Line ${i + 1}: enter two decimal numbers separated by a comma.`);
    const [x, y] = parts.map(Number);
    if (![x, y].every(n => Number.isFinite(n) && Math.abs(n) <= 1)) throw new RangeError(`Line ${i + 1}: both coordinates must be between -1 and 1.`);
    return { x, y };
  });
}

export function mapPoints(points, width, height, radians = 0) {
  const box = dimensions(width, height);
  if (!Array.isArray(points) || !points.length || points.length > 100) throw new RangeError('Supply 1 to 100 points.');
  if (!Number.isFinite(radians) || Math.abs(radians) > 2 * Math.PI) throw new RangeError('Rotation must be within -2π to 2π radians.');
  const c = Math.cos(radians), s = Math.sin(radians);
  const rows = points.map((point, i) => {
    if (!point || ![point.x, point.y].every(n => Number.isFinite(n) && Math.abs(n) <= 1)) throw new RangeError(`Point ${i + 1} is outside the logical square.`);
    let x = point.x * c - point.y * s, y = point.x * s + point.y * c;
    if (Math.abs(x) > 1 + 1e-12 || Math.abs(y) > 1 + 1e-12) throw new RangeError(`Point ${i + 1} leaves the logical square after rotation. Reduce the rotation or point size.`);
    x = Math.max(-1, Math.min(1, x)); y = Math.max(-1, Math.min(1, y));
    const exactX = box.left + (x + 1) * box.span / 2;
    const exactY = box.top + (1 - y) * box.span / 2;
    const pixelX = Math.round(exactX), pixelY = Math.round(exactY);
    const restoredX = 2 * (pixelX - box.left) / box.span - 1;
    const restoredY = 1 - 2 * (pixelY - box.top) / box.span;
    return { index: i + 1, x, y, exactX, exactY, pixelX, pixelY, restoredX, restoredY,
      error: Math.hypot(restoredX - x, restoredY - y) };
  });
  return { width, height, ...box, rows, maxError: Math.max(...rows.map(p => p.error)) };
}
