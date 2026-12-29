import test from 'node:test';
import assert from 'node:assert/strict';
import { analyzeMessage } from '../src/logic/messageAnalyzer.js';
import { buildHighlightSegments } from '../src/utils/textHighlight.js';

test('1. Normal everyday message returns no obvious warning signs', () => {
  const res = analyzeMessage('Hi Mom, reaching home by 7 pm for dinner.');
  assert.equal(res.isEmpty, false);
  assert.equal(res.riskLevel, 'none');
  assert.equal(res.labelKey, 'risk.none');
  assert.equal(res.indicators.length, 0);
});

test('2. Suspicious OTP request triggers high-risk indicator', () => {
  const msg = 'Share the 6-digit OTP sent to your phone to verify refund.';
  const res = analyzeMessage(msg);
  assert.equal(res.riskLevel, 'high');
  assert.equal(res.labelKey, 'risk.high');
  assert.ok(res.indicators.some((i) => i.id === 'otp_pin_request'));
  assert.ok(res.allMatches.length > 0);
});

test('3. Fake bank KYC message detects urgency, KYC, and impersonation', () => {
  const msg = 'URGENT: Your SBI account will be blocked today. Update KYC immediately.';
  const res = analyzeMessage(msg);
  assert.equal(res.riskLevel, 'high');
  const ids = res.indicators.map((i) => i.id);
  assert.ok(ids.includes('urgency_block'));
  assert.ok(ids.includes('fake_kyc'));
  assert.ok(ids.includes('impersonation'));
});

test('4. Fake prize / lottery message detected with payment request', () => {
  const msg = 'Congratulations! You won Rs 25,00,000 lottery. Pay Rs 500 processing fee.';
  const res = analyzeMessage(msg);
  assert.ok(res.riskLevel === 'high' || res.riskLevel === 'suspicious');
  const ids = res.indicators.map((i) => i.id);
  assert.ok(ids.includes('prize_lottery'));
  assert.ok(ids.includes('unexpected_payment'));
});

test('5. Suspicious job offer detected', () => {
  const msg = 'Earn Rs 5000 per day work from home! Pay Rs 999 registration fee on Telegram.';
  const res = analyzeMessage(msg);
  assert.ok(res.riskLevel === 'high' || res.riskLevel === 'suspicious');
  const ids = res.indicators.map((i) => i.id);
  assert.ok(ids.includes('fake_job'));
  assert.ok(ids.includes('unexpected_payment'));
});

test('6. Message with suspicious URL extracts URL safely', () => {
  const msg = 'Verify account at http://bit.ly/free-kyc-now';
  const res = analyzeMessage(msg);
  assert.ok(res.riskLevel === 'high' || res.riskLevel === 'suspicious');
  assert.ok(res.indicators.some((i) => i.id === 'suspicious_link'));
  assert.deepEqual(res.extractedUrls, ['http://bit.ly/free-kyc-now']);
});

test('7. Empty / whitespace input is handled cleanly', () => {
  const res = analyzeMessage('   \n  ');
  assert.equal(res.isEmpty, true);
  assert.equal(res.indicators.length, 0);
});

test('8. Remote access / APK lure triggers high risk', () => {
  const msg = 'Please install AnyDesk or support.apk to receive refund.';
  const res = analyzeMessage(msg);
  assert.equal(res.riskLevel, 'high');
  assert.ok(res.indicators.some((i) => i.id === 'unknown_app'));
});

test('9. Digital arrest threat triggers high risk', () => {
  const msg = 'This is CBI calling. You are under digital arrest, stay on video call and do not tell anyone.';
  const res = analyzeMessage(msg);
  assert.equal(res.riskLevel, 'high');
  assert.ok(res.indicators.some((i) => i.id === 'threat_manipulation'));
});

test('10. Highlight segment builder merges overlapping spans without losing text', () => {
  const text = 'Urgent: update KYC now';
  const segments = buildHighlightSegments(text, [
    { start: 0, end: 6 },
    { start: 8, end: 18 },
    { start: 15, end: 22 },
  ]);
  assert.equal(segments.map((s) => s.text).join(''), text);
  assert.ok(segments.some((s) => s.highlighted));
});
