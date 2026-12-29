/**
 * Merges potentially overlapping match spans into sorted non-overlapping segments
 * suitable for inline highlighting.
 * Pure JS — no React Native imports.
 */
export function buildHighlightSegments(text, matches = []) {
  const source = String(text || '');
  if (!source || !Array.isArray(matches) || matches.length === 0) {
    return [{ text: source, highlighted: false }];
  }

  const validSpans = matches
    .filter(
      (m) =>
        typeof m?.start === 'number' &&
        typeof m?.end === 'number' &&
        m.start >= 0 &&
        m.end > m.start &&
        m.end <= source.length
    )
    .sort((a, b) => a.start - b.start || b.end - a.end);

  if (validSpans.length === 0) {
    return [{ text: source, highlighted: false }];
  }

  const merged = [];
  for (const span of validSpans) {
    const last = merged[merged.length - 1];
    if (!last || span.start > last.end) {
      merged.push({ start: span.start, end: span.end });
    } else if (span.end > last.end) {
      last.end = span.end;
    }
  }

  const segments = [];
  let cursor = 0;
  for (const span of merged) {
    if (span.start > cursor) {
      segments.push({ text: source.slice(cursor, span.start), highlighted: false });
    }
    segments.push({ text: source.slice(span.start, span.end), highlighted: true });
    cursor = span.end;
  }
  if (cursor < source.length) {
    segments.push({ text: source.slice(cursor), highlighted: false });
  }
  return segments;
}
