import { ADVISORIES } from '../data/advisories';

/**
 * Advisory data provider.
 * v1 operates strictly offline using curated local educational advisories.
 * Architecture is ready for future optional remote verified feed / push updates
 * without modifying AlertsScreen.js.
 */
export async function fetchAdvisories() {
  return {
    items: ADVISORIES,
    mode: 'offline-sample',
  };
}

export function getAdvisoryCategories(items = ADVISORIES) {
  const unique = [...new Set(items.map((a) => a.category))];
  return unique;
}
