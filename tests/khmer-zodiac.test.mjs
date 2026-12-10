// Regression tests for the Buddhist Era (ព.ស.) boundary and the Khmer zodiac.
//
// These tests pin down the corrected behaviour: the B.E. year advances by one
// on the day AFTER Visak Bochea (a moveable festival in late April / May), NOT
// on 1 January and NOT at Khmer New Year. Visak Bochea itself still uses the
// +543 offset. The 12-animal zodiac changes separately at Khmer New Year in
// mid-April, and the Sak (ស័ក) changes on yet a third date, Lerng Sak
// (ថ្ងៃឡើងស័ក, 16 April), as the last digit of the Chula Sakarat year.
//
// Run with:  node --test tests/khmer-zodiac.test.mjs
//
// The source is TypeScript. Node 24 strips types natively; the small resolve
// hook below lets the extensionless relative imports in `src/lib/*.ts`
// (e.g. `./khmer-converter`) resolve to their `.ts` files.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import module from 'node:module';
import { existsSync } from 'node:fs';
import { dirname, resolve as resolvePath } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const srcRoot = resolvePath(here, '..', 'src');

module.registerHooks({
  resolve(specifier, context, nextResolve) {
    const isRelative = specifier.startsWith('./') || specifier.startsWith('../');
    const hasExtension = /\.[a-zA-Z0-9]+$/.test(specifier);
    if (isRelative && !hasExtension && context.parentURL) {
      const candidate = new URL(specifier + '.ts', context.parentURL);
      if (existsSync(fileURLToPath(candidate))) {
        return { url: candidate.href, shortCircuit: true };
      }
    }
    return nextResolve(specifier, context);
  },
});

const { getKhmerZodiacInfo } = await import(
  pathToFileURL(resolvePath(srcRoot, 'lib', 'khmer-zodiac.ts')).href
);

test('B.E. is +543 through Visak Bochea and +544 from the day after (2026)', () => {
  // 2026 Visak Bochea = 1 May: 30 April AND 1 May are both +543; 2 May is +544.
  assert.equal(getKhmerZodiacInfo(new Date(2026, 3, 30)).beYear, 2569);
  assert.equal(getKhmerZodiacInfo(new Date(2026, 4, 1)).beYear, 2569);
  assert.equal(getKhmerZodiacInfo(new Date(2026, 4, 2)).beYear, 2570);
});

test('B.E. does not change on 1 January', () => {
  assert.equal(getKhmerZodiacInfo(new Date(2026, 0, 1)).beYear, 2569);
  assert.equal(getKhmerZodiacInfo(new Date(2026, 0, 1)).beYear, 2026 + 543);
});

test('B.E. does not change at Khmer New Year (mid-April)', () => {
  // 14 April 2026 is after Khmer New Year but before Visak Bochea (1 May).
  assert.equal(getKhmerZodiacInfo(new Date(2026, 3, 14)).beYear, 2569);
});

test('B.E. advances later in the same calendar year (2026)', () => {
  assert.equal(getKhmerZodiacInfo(new Date(2026, 1, 14)).beYear, 2569);
  assert.equal(getKhmerZodiacInfo(new Date(2026, 10, 15)).beYear, 2570);
});

test('B.E. boundary follows the per-year Visak Bochea date (2025)', () => {
  // 2025 Visak Bochea = 11 May: 11 May is still +543, 12 May is +544.
  assert.equal(getKhmerZodiacInfo(new Date(2025, 4, 11)).beYear, 2568);
  assert.equal(getKhmerZodiacInfo(new Date(2025, 4, 12)).beYear, 2569);
});

test('Unlisted years inside the Visak Bochea window are flagged as approximate', () => {
  // 2000 is not in the verified Visak Bochea table.
  // Before Khmer New Year the +543 result is certain.
  const before = getKhmerZodiacInfo(new Date(2000, 2, 1)); // 1 March
  assert.equal(before.beYear, 2543);
  assert.equal(before.beYearIsApproximate, false);

  // After the moveable window (June onwards) the +544 result is certain.
  const after = getKhmerZodiacInfo(new Date(2000, 6, 1)); // 1 July
  assert.equal(after.beYear, 2544);
  assert.equal(after.beYearIsApproximate, false);

  // Inside the moveable window (14 April – 31 May) the exact +543/+544
  // boundary cannot be determined, so the value must be flagged rather than
  // silently assuming the Khmer New Year boundary.
  const inside = getKhmerZodiacInfo(new Date(2000, 3, 14)); // 14 April
  assert.equal(inside.beYearIsApproximate, true);
});

test('animal zodiac changes at Khmer New Year, not at Visak Bochea', () => {
  // 14 April 2026 -> after Khmer New Year, so the animal has already advanced.
  assert.equal(getKhmerZodiacInfo(new Date(2026, 3, 14)).animal.english, 'Horse');
  // 13 April 2026 -> still the previous animal (Snake).
  assert.equal(getKhmerZodiacInfo(new Date(2026, 3, 13)).animal.english, 'Snake');
  // Both are still B.E. 2569 because Visak Bochea is 1 May.
  assert.equal(getKhmerZodiacInfo(new Date(2026, 3, 13)).beYear, 2569);
  assert.equal(getKhmerZodiacInfo(new Date(2026, 3, 14)).beYear, 2569);
});

test('Sak is the last digit of the Chula Sakarat year, not the B.E. year', () => {
  // Chula Sakarat = B.E. - 1182 in steady state, and Sak = last digit of CS.
  // B.E. 2570 -> Chula Sakarat 1388 -> Atthasak (អដ្ឋស័ក).
  assert.equal(getKhmerZodiacInfo(new Date(2026, 10, 15)).beYear, 2570);
  assert.equal(getKhmerZodiacInfo(new Date(2026, 10, 15)).sak.english, 'Atthasak');
  assert.equal(getKhmerZodiacInfo(new Date(2026, 10, 15)).sak.number, 8);
  assert.equal(getKhmerZodiacInfo(new Date(2026, 10, 15)).sak.khmer, 'អដ្ឋស័ក');

  // B.E. 2569 -> Chula Sakarat 1387 -> Saptasak (សប្តស័ក).
  assert.equal(getKhmerZodiacInfo(new Date(2026, 0, 1)).beYear, 2569);
  assert.equal(getKhmerZodiacInfo(new Date(2026, 0, 1)).sak.english, 'Saptasak');
  assert.equal(getKhmerZodiacInfo(new Date(2026, 0, 1)).sak.number, 7);
  assert.equal(getKhmerZodiacInfo(new Date(2026, 0, 1)).sak.khmer, 'សប្តស័ក');
});

test('Sak advances at Lerng Sak (16 April), separate from New Year and Visak Bochea', () => {
  // Three distinct transitions in 2026: the animal zodiac at Khmer New Year
  // (14 April), the Sak at Lerng Sak (16 April), and the B.E. year on the day
  // after Visak Bochea (2 May).
  const beforeLerngSak = getKhmerZodiacInfo(new Date(2026, 3, 15)); // 15 April
  const onLerngSak = getKhmerZodiacInfo(new Date(2026, 3, 16)); // 16 April

  // Sak: Saptasak -> Atthasak across Lerng Sak...
  assert.equal(beforeLerngSak.sak.english, 'Saptasak');
  assert.equal(onLerngSak.sak.english, 'Atthasak');

  // ...while the animal has already advanced at Khmer New Year and stays put...
  assert.equal(beforeLerngSak.animal.english, 'Horse');
  assert.equal(onLerngSak.animal.english, 'Horse');

  // ...and the B.E. year is still 2569 on both days. It only advances on 2 May.
  assert.equal(beforeLerngSak.beYear, 2569);
  assert.equal(onLerngSak.beYear, 2569);
  assert.equal(getKhmerZodiacInfo(new Date(2026, 4, 1)).beYear, 2569); // Visak Bochea
  assert.equal(getKhmerZodiacInfo(new Date(2026, 4, 2)).beYear, 2570); // day after

  // The Sak does NOT change at the B.E. boundary: on 2 May it is still Atthasak.
  assert.equal(getKhmerZodiacInfo(new Date(2026, 4, 2)).sak.english, 'Atthasak');
});
