import test from 'node:test';
import assert from 'node:assert/strict';
import { searchGuidance } from '../src/logic/guidanceSearch.js';
import { GUIDANCE_SCENARIOS } from '../src/data/guidanceScenarios.js';

const cases = [
  ['Someone sent me a QR code to receive money', 'upi-qr'],
  ['I received a call claiming to be from the police', 'digital-arrest'],
  ['A job offer is asking me to pay a registration fee', 'fake-jobs'],
  ['I accidentally shared my OTP', 'otp-banking'],
  ['Someone asked me to install an APK', 'remote-access'],
  ['I clicked a suspicious link', 'phishing-links'],
];

for (const [query, expectedTopicId] of cases) {
  test(`guidanceSearch matches "${query}" -> ${expectedTopicId}`, () => {
    const matches = searchGuidance(query, GUIDANCE_SCENARIOS);
    assert.ok(matches.length > 0, `Expected match for: ${query}`);
    assert.equal(matches[0].relatedTopicId, expectedTopicId);
  });
}

test('guidanceSearch returns empty array for empty or gibberish query', () => {
  assert.deepEqual(searchGuidance('   ', GUIDANCE_SCENARIOS), []);
  assert.deepEqual(searchGuidance('zzzqxwvv', GUIDANCE_SCENARIOS), []);
});
