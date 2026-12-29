import test from 'node:test';
import assert from 'node:assert/strict';
import { analyzeUrl } from '../src/logic/urlAnalyzer.js';

test('1. Valid ordinary HTTPS website shows no obvious warning signs', () => {
  const res = analyzeUrl('https://www.wikipedia.org/wiki/India');
  assert.equal(res.isValidStructure, true);
  assert.equal(res.riskLevel, 'none');
  assert.equal(res.labelKey, 'risk.none');
  assert.equal(res.indicators.length, 0);
});

test('2. Official SBI domain is NOT falsely flagged as lookalike', () => {
  const res = analyzeUrl('https://sbi.co.in/');
  assert.equal(res.isValidStructure, true);
  assert.equal(res.riskLevel, 'none');
});

test('3. Invalid URL structure handled gracefully without throwing', () => {
  const res = analyzeUrl('not a valid url ::: //');
  assert.equal(res.isValidStructure, false);
  assert.ok(res.indicators.some((i) => i.id === 'invalid_structure'));
});

test('4. Shortened URL flagged as suspicious', () => {
  const res = analyzeUrl('https://bit.ly/3xyzAbC');
  assert.equal(res.riskLevel, 'suspicious');
  assert.ok(res.indicators.some((i) => i.id === 'shortener'));
});

test('5. IP-address-based HTTP URL flagged high risk', () => {
  const res = analyzeUrl('http://192.168.1.50/login/sbi');
  assert.equal(res.riskLevel, 'high');
  const ids = res.indicators.map((i) => i.id);
  assert.ok(ids.includes('ip_address'));
  assert.ok(ids.includes('non_https'));
});

test('6. Lookalike bank domain & risky TLD flagged high risk', () => {
  const res = analyzeUrl('https://sb1-kyc-verify.xyz/login');
  assert.equal(res.riskLevel, 'high');
  const ids = res.indicators.map((i) => i.id);
  assert.ok(ids.includes('lookalike_brand'));
  assert.ok(ids.includes('risky_tld'));
});

test('7. Brand placed in subdomain flagged high risk', () => {
  const res = analyzeUrl('https://sbi.secure-login.top/update');
  assert.equal(res.riskLevel, 'high');
  assert.ok(res.indicators.some((i) => i.id === 'brand_in_subdomain'));
});

test('8. Unusual sensitive URL parameters flagged', () => {
  const res = analyzeUrl('https://example.com/auth?otp=123&pin=456&redirect=http://evil.example');
  assert.ok(res.indicators.some((i) => i.id === 'suspicious_params'));
});

test('9. Empty input handled cleanly', () => {
  const res = analyzeUrl('   ');
  assert.equal(res.isEmpty, true);
  assert.equal(res.indicators.length, 0);
});

test('10. @ symbol authority trick and punycode flagged high risk', () => {
  const atRes = analyzeUrl('https://sbi.co.in@evil.xyz/login');
  assert.equal(atRes.riskLevel, 'high');
  assert.ok(atRes.indicators.some((i) => i.id === 'misleading_chars'));

  const punyRes = analyzeUrl('https://xn--sbi-9ta.com/login');
  assert.equal(punyRes.riskLevel, 'high');
  assert.ok(punyRes.indicators.some((i) => i.id === 'punycode'));
});
