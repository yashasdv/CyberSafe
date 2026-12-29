// Pure JS Suspicious URL Checker — zero React Native imports.
// Never opens, fetches, executes, or downloads anything from submitted URLs.

import {
  HIGH_RISK_TLDS,
  KNOWN_BRANDS,
  SUSPICIOUS_URL_PARAMS,
  URL_SHORTENERS,
} from '../data/detectionRules.js';

function isOfficialDomain(hostname, officialList) {
  return officialList.some((domain) => hostname === domain || hostname.endsWith(`.${domain}`));
}

function isIpHost(hostname) {
  const clean = hostname.replace(/^\[|\]$/g, '');
  // Standard IPv4
  if (/^(?:\d{1,3}\.){3}\d{1,3}$/.test(clean)) {
    return clean.split('.').every((octet) => Number(octet) >= 0 && Number(octet) <= 255);
  }
  // Hex or pure decimal IPv4 obfuscation
  if (/^0x[0-9a-f]+$/i.test(clean) || /^\d{7,}$/.test(clean)) {
    return true;
  }
  // IPv6 literal
  if (clean.includes(':') && /^[0-9a-f:]+$/i.test(clean)) {
    return true;
  }
  return false;
}

function normalizeCandidateUrl(raw) {
  const trimmed = raw.trim();
  if (/\s/.test(trimmed)) return { ok: false, url: null, addedScheme: false };
  const hasScheme = /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(trimmed);
  if (hasScheme && !/^https?:\/\//i.test(trimmed)) {
    // Non-web schemes like javascript:, data:, file:
    return { ok: false, url: null, addedScheme: false };
  }
  const withScheme = hasScheme ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(withScheme);
    if (!parsed.hostname || (!parsed.hostname.includes('.') && !isIpHost(parsed.hostname))) {
      return { ok: false, url: null, addedScheme: !hasScheme };
    }
    return { ok: true, url: parsed, addedScheme: !hasScheme, hasScheme };
  } catch {
    return { ok: false, url: null, addedScheme: !hasScheme };
  }
}

function getMainDomain(hostname) {
  const parts = hostname.split('.').filter(Boolean);
  if (parts.length <= 2) return hostname;
  const lastTwo = parts.slice(-2).join('.');
  const twoPartTlds = ['co.in', 'gov.in', 'nic.in', 'ac.in', 'org.in', 'net.in', 'co.uk', 'com.au'];
  if (twoPartTlds.includes(lastTwo) && parts.length >= 3) {
    return parts.slice(-3).join('.');
  }
  return lastTwo;
}

function addIndicator(list, id, severity, detail) {
  if (list.some((item) => item.id === id)) return;
  list.push({
    id,
    severity,
    titleKey: `urlChecker.indicators.${id}.title`,
    explanationKey: `urlChecker.indicators.${id}.explanation`,
    detail: detail || null,
  });
}

export function analyzeUrl(rawInput) {
  const submittedUrl = typeof rawInput === 'string' ? rawInput.trim() : '';

  if (!submittedUrl) {
    return {
      isEmpty: true,
      submittedUrl: '',
      normalizedUrl: null,
      isValidStructure: false,
      hostname: null,
      riskLevel: 'none',
      labelKey: 'risk.none',
      indicators: [],
      nextStepKeys: [],
    };
  }

  const indicators = [];
  const parsedResult = normalizeCandidateUrl(submittedUrl);

  // Check dangerous characters even before failing parse
  if (submittedUrl.includes('@')) {
    addIndicator(indicators, 'misleading_chars', 'high', '@');
  }

  if (!parsedResult.ok || !parsedResult.url) {
    addIndicator(indicators, 'invalid_structure', 'medium', submittedUrl);
    return {
      isEmpty: false,
      submittedUrl,
      normalizedUrl: null,
      isValidStructure: false,
      hostname: null,
      riskLevel: indicators.some((i) => i.severity === 'high') ? 'high' : 'suspicious',
      labelKey: indicators.some((i) => i.severity === 'high') ? 'risk.high' : 'risk.suspicious',
      indicators,
      nextStepKeys: ['urlChecker.steps.doNotOpen', 'urlChecker.steps.verifyDomain'],
    };
  }

  const parsed = parsedResult.url;
  const hostname = parsed.hostname.toLowerCase();
  const mainDomain = getMainDomain(hostname);
  const tld = hostname.split('.').pop();
  const subdomainPart = hostname === mainDomain ? '' : hostname.slice(0, Math.max(0, hostname.length - mainDomain.length - 1));

  // 1. Non-HTTPS check (only when user explicitly entered http://)
  if (parsedResult.hasScheme && parsed.protocol === 'http:') {
    addIndicator(indicators, 'non_https', 'medium', 'http://');
  }

  // 2. IP-address-based URL
  if (isIpHost(hostname)) {
    addIndicator(indicators, 'ip_address', 'high', hostname);
  }

  // 3. URL shortener
  if (URL_SHORTENERS.some((s) => hostname === s || hostname.endsWith(`.${s}`))) {
    addIndicator(indicators, 'shortener', 'medium', hostname);
  }

  // 4. Punycode / unusual chars
  if (hostname.includes('xn--')) {
    addIndicator(indicators, 'punycode', 'high', hostname);
  }
  if (/[^\x00-\x7F]/.test(hostname) || (hostname.match(/-/g) || []).length >= 3 || /%2f|%40/i.test(submittedUrl)) {
    addIndicator(indicators, 'misleading_chars', 'medium', hostname);
  }

  // 5. Subdomain depth
  const labels = hostname.split('.').filter(Boolean);
  if (!isIpHost(hostname) && labels.length >= 5) {
    addIndicator(indicators, 'excessive_subdomains', 'medium', hostname);
  }

  // 6. Lookalike brands & brand-in-subdomain
  const normalizedHostForCheck = mainDomain
    .replace(/0/g, 'o')
    .replace(/1/g, 'l')
    .replace(/rn/g, 'm');

  for (const entry of KNOWN_BRANDS) {
    if (isOfficialDomain(hostname, entry.official)) continue;

    if (subdomainPart && entry.tokens.some((tok) => subdomainPart.includes(tok))) {
      addIndicator(indicators, 'brand_in_subdomain', 'high', `${entry.brand} → ${mainDomain}`);
    }

    const hitMain =
      entry.tokens.some((tok) => mainDomain.includes(tok)) ||
      (entry.brand.length >= 4 && normalizedHostForCheck.includes(entry.brand));
    if (hitMain) {
      addIndicator(indicators, 'lookalike_brand', 'high', `${entry.brand} (${mainDomain})`);
    }
  }

  // 7. Risky TLD
  if (!isIpHost(hostname) && HIGH_RISK_TLDS.includes(tld)) {
    addIndicator(indicators, 'risky_tld', 'medium', `.${tld}`);
  }

  // 8. Suspicious URL query parameters
  const flaggedParams = [];
  for (const [key, value] of parsed.searchParams.entries()) {
    const k = key.toLowerCase();
    const v = String(value || '').toLowerCase();
    if (SUSPICIOUS_URL_PARAMS.includes(k) || (v.startsWith('http://') || v.startsWith('https://'))) {
      flaggedParams.push(key);
    }
  }
  if (flaggedParams.length > 0) {
    addIndicator(indicators, 'suspicious_params', 'medium', [...new Set(flaggedParams)].join(', '));
  }

  const hasHigh = indicators.some((i) => i.severity === 'high');
  const riskLevel = hasHigh || indicators.length >= 3 ? 'high' : indicators.length > 0 ? 'suspicious' : 'none';

  const nextStepKeys =
    riskLevel === 'none'
      ? ['urlChecker.steps.verifyDomain', 'urlChecker.steps.checkGov', 'urlChecker.steps.neverEnterCreds']
      : [
          'urlChecker.steps.doNotOpen',
          'urlChecker.steps.verifyDomain',
          'urlChecker.steps.checkGov',
          'urlChecker.steps.neverEnterCreds',
          'urlChecker.steps.reportIfNeeded',
        ];

  return {
    isEmpty: false,
    submittedUrl,
    normalizedUrl: parsed.href,
    isValidStructure: true,
    hostname,
    riskLevel,
    labelKey: `risk.${riskLevel}`,
    indicators,
    nextStepKeys,
  };
}
