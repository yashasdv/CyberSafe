import test from 'node:test';
import assert from 'node:assert/strict';
import en from '../src/translations/en.js';
import kn from '../src/translations/kn.js';
import { FRAUD_TOPICS } from '../src/data/fraudTopics.js';
import { EMERGENCY_GUIDES } from '../src/data/emergencyGuides.js';
import { PREVENTION_GUIDES } from '../src/data/preventionGuides.js';
import { ADVISORIES } from '../src/data/advisories.js';
import { VERIFY_GUIDES } from '../src/data/verifyGuides.js';
import { GUIDANCE_SCENARIOS } from '../src/data/guidanceScenarios.js';
import { HELP_DIRECTORY } from '../src/data/helpDirectory.js';

function collectKeys(obj, prefix = '') {
  const keys = [];
  for (const [k, v] of Object.entries(obj)) {
    const full = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      keys.push(...collectKeys(v, full));
    } else {
      keys.push(full);
    }
  }
  return keys.sort();
}

function getValue(obj, path) {
  return path.split('.').reduce((acc, part) => (acc ? acc[part] : undefined), obj);
}

test('en.js and kn.js have exact 1:1 key parity and non-empty values', () => {
  const enKeys = collectKeys(en);
  const knKeys = collectKeys(kn);
  assert.deepEqual(knKeys, enKeys);

  for (const key of enKeys) {
    const enVal = getValue(en, key);
    const knVal = getValue(kn, key);
    if (Array.isArray(enVal)) {
      assert.ok(Array.isArray(knVal) && knVal.length === enVal.length, `Array length mismatch at ${key}`);
    } else {
      assert.ok(typeof enVal === 'string' && enVal.trim().length > 0, `Empty EN string at ${key}`);
      assert.ok(typeof knVal === 'string' && knVal.trim().length > 0, `Empty KN string at ${key}`);
    }
  }
});

test('Exact required risk labels are preserved in English', () => {
  assert.equal(en.risk.high, 'High-risk indicators detected');
  assert.equal(en.risk.suspicious, 'Suspicious indicators detected');
  assert.equal(en.risk.none, 'No obvious warning signs found');
});

function assertBilingualObject(obj, label) {
  for (const [field, val] of Object.entries(obj)) {
    if (val && typeof val === 'object' && !Array.isArray(val) && ('en' in val || 'kn' in val)) {
      assert.ok('en' in val && 'kn' in val, `Missing en/kn in ${label}.${field}`);
      if (Array.isArray(val.en)) {
        assert.ok(val.en.length > 0 && Array.isArray(val.kn) && val.kn.length > 0, `Empty array in ${label}.${field}`);
      } else {
        assert.ok(String(val.en).trim().length > 0 && String(val.kn).trim().length > 0, `Empty text in ${label}.${field}`);
      }
    }
  }
}

test('All structured data modules have required counts and en/kn parity', () => {
  assert.equal(FRAUD_TOPICS.length, 10);
  assert.equal(EMERGENCY_GUIDES.length, 8);
  assert.equal(PREVENTION_GUIDES.length, 10);
  assert.equal(ADVISORIES.length, 7);
  assert.equal(VERIFY_GUIDES.length, 7);
  assert.equal(HELP_DIRECTORY.length, 4);
  assert.ok(GUIDANCE_SCENARIOS.length >= 6);

  for (const [name, list] of [
    ['FRAUD_TOPICS', FRAUD_TOPICS],
    ['EMERGENCY_GUIDES', EMERGENCY_GUIDES],
    ['PREVENTION_GUIDES', PREVENTION_GUIDES],
    ['ADVISORIES', ADVISORIES],
    ['VERIFY_GUIDES', VERIFY_GUIDES],
    ['GUIDANCE_SCENARIOS', GUIDANCE_SCENARIOS],
    ['HELP_DIRECTORY', HELP_DIRECTORY],
  ]) {
    list.forEach((item, idx) => assertBilingualObject(item, `${name}[${idx}]`));
  }

  // Every advisory must be explicitly marked as sample
  for (const adv of ADVISORIES) {
    assert.equal(adv.isSample, true);
  }
});
