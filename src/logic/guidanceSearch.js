// Pure JS local keyword search for "What Should I Do?" — zero RN imports, zero AI/API.

export function searchGuidance(query, scenarios = []) {
  const cleaned = String(query || '').toLowerCase().trim();
  if (!cleaned) return [];

  const tokens = cleaned
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 2);

  const scored = [];
  for (const scenario of scenarios) {
    let score = 0;

    for (const kw of scenario.keywords || []) {
      const k = kw.toLowerCase();
      if (cleaned.includes(k)) {
        // Multi-word exact phrase matches weigh higher
        score += k.includes(' ') ? 8 : 4;
      } else if (tokens.some((tok) => tok === k || (tok.length >= 4 && k.includes(tok)))) {
        score += 2;
      }
    }

    const titleText = `${scenario.title?.en || ''} ${scenario.title?.kn || ''}`.toLowerCase();
    for (const tok of tokens) {
      if (tok.length >= 3 && titleText.includes(tok)) {
        score += 1;
      }
    }

    if (score > 0) {
      scored.push({ scenario, score });
    }
  }

  return scored.sort((a, b) => b.score - a.score).map((item) => item.scenario);
}
