// Pure JS Smart Message Analyzer — zero React Native imports.
// Local rule-based pattern matching only. Never stores, transmits, or executes input.

import { MESSAGE_RULES } from '../data/detectionRules.js';

const URL_EXTRACT_REGEX = /(?:https?:\/\/[^\s"'<>]+|\b(?:bit\.ly|tinyurl\.com|t\.co|cutt\.ly|rb\.gy|is\.gd|shorturl\.at|tiny\.cc)\/[^\s"'<>]*)/gi;

function findMatches(text, regexList) {
  const matches = [];
  const seen = new Set();

  for (const baseRegex of regexList) {
    const flags = baseRegex.flags.includes('g') ? baseRegex.flags : `${baseRegex.flags}g`;
    const regex = new RegExp(baseRegex.source, flags);
    let m;
    while ((m = regex.exec(text)) !== null) {
      const value = m[0];
      if (!value) {
        regex.lastIndex += 1;
        continue;
      }
      const start = m.index;
      const end = start + value.length;
      const key = `${start}:${end}`;
      if (!seen.has(key)) {
        seen.add(key);
        matches.push({ text: value, start, end });
      }
    }
  }
  return matches.sort((a, b) => a.start - b.start);
}

function extractUrls(text) {
  const found = text.match(URL_EXTRACT_REGEX) || [];
  const cleaned = found.map((u) => u.replace(/[.,;:!?)]+$/, ''));
  return [...new Set(cleaned)];
}

export function analyzeMessage(rawText) {
  const text = typeof rawText === 'string' ? rawText : '';
  const trimmed = text.trim();

  if (!trimmed) {
    return {
      isEmpty: true,
      riskLevel: 'none',
      labelKey: 'risk.none',
      score: 0,
      indicators: [],
      allMatches: [],
      extractedUrls: [],
      recommendedActionKeys: [],
      avoidActionKeys: [],
    };
  }

  const indicators = [];
  const allMatches = [];
  let score = 0;
  let hasHighSeverity = false;

  for (const rule of MESSAGE_RULES) {
    const matches = findMatches(text, rule.patterns);
    if (matches.length > 0) {
      indicators.push({
        id: rule.id,
        category: rule.id,
        severity: rule.severity,
        titleKey: `messageAnalyzer.indicators.${rule.id}.title`,
        explanationKey: `messageAnalyzer.indicators.${rule.id}.explanation`,
        whySuspiciousKey: `messageAnalyzer.indicators.${rule.id}.why`,
        matches,
      });
      allMatches.push(...matches);
      score += rule.weight;
      if (rule.severity === 'high') {
        hasHighSeverity = true;
      }
    }
  }

  let riskLevel = 'none';
  if (score >= 60 || (hasHighSeverity && score >= 45) || indicators.some((i) => i.id === 'otp_pin_request' || i.id === 'unknown_app' || i.id === 'threat_manipulation')) {
    riskLevel = 'high';
  } else if (score >= 20 || indicators.length > 0) {
    riskLevel = 'suspicious';
  }

  const extractedUrls = extractUrls(text);

  const recommendedActionKeys = [];
  const avoidActionKeys = [];

  if (riskLevel === 'high' || riskLevel === 'suspicious') {
    recommendedActionKeys.push('messageAnalyzer.actions.verifyOfficial', 'messageAnalyzer.actions.doNotClick');
    if (extractedUrls.length > 0) {
      recommendedActionKeys.push('messageAnalyzer.actions.checkUrl');
    }
    recommendedActionKeys.push('messageAnalyzer.actions.askTrusted', 'messageAnalyzer.actions.reportChakshu');
    if (riskLevel === 'high') {
      recommendedActionKeys.push('messageAnalyzer.actions.contact1930');
    }

    avoidActionKeys.push(
      'messageAnalyzer.avoid.noOtp',
      'messageAnalyzer.avoid.noPay',
      'messageAnalyzer.avoid.noApk',
      'messageAnalyzer.avoid.noPanic',
      'messageAnalyzer.avoid.noForward'
    );
  } else {
    recommendedActionKeys.push('messageAnalyzer.actions.verifyOfficial', 'messageAnalyzer.actions.askTrusted');
    avoidActionKeys.push('messageAnalyzer.avoid.noOtp', 'messageAnalyzer.avoid.noPay');
  }

  return {
    isEmpty: false,
    riskLevel,
    labelKey: `risk.${riskLevel}`,
    score: Math.min(score, 100),
    indicators,
    allMatches,
    extractedUrls,
    recommendedActionKeys,
    avoidActionKeys,
  };
}
