import { expect, test } from 'bun:test';
import { existsSync, readFileSync, statSync } from 'node:fs';

const assets = new URL('../../public/images/dona-lucy-salgados/', import.meta.url);
const source = readFileSync(new URL('../../src/components/site/DonaLucySalgadosPage.tsx', import.meta.url), 'utf8');

test('Dona Lucy preserves original media and serves responsive WebP without replacing managed overrides', () => {
  expect(source).toMatch(/src="\/images\/dona-lucy-salgados\/hero\.webp"\s+widths=\{\[480, 960, 1440\]\}/);
  expect(source).toContain('src="/images/dona-lucy-salgados/logo.webp"');
  expect(source).toContain('managedField="heroImageUrl"');
  expect(source).toContain('managedField="logoUrl"');
  for (const name of ['hero.png', 'logo.png']) expect(existsSync(new URL(name, assets))).toBe(true);
  for (const [name, limit] of [
    ['hero-480.webp', 50000],
    ['hero-960.webp', 150000],
    ['hero-1440.webp', 260000],
    ['hero.webp', 260000],
    ['logo.webp', 50000],
  ] as const) {
    const path = new URL(name, assets);
    const header = readFileSync(path).subarray(0, 12);
    expect(header.subarray(0, 4).toString('ascii')).toBe('RIFF');
    expect(header.subarray(8, 12).toString('ascii')).toBe('WEBP');
    expect(statSync(path).size).toBeLessThan(limit);
  }
});
