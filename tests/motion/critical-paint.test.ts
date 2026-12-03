import { expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { isMotionContentVisible } from '../../src/lib/motion-visibility';

test('conteúdo crítico permanece disponível mesmo após hidratação e antes do observer', () => {
  expect(isMotionContentVisible({ firstPaint: true, armed: true, seen: false, reduced: false })).toBe(true);
});
test('opt-in não desativa a revelação dos demais blocos', () => {
  expect(isMotionContentVisible({ firstPaint: false, armed: true, seen: false, reduced: false })).toBe(false);
  expect(isMotionContentVisible({ firstPaint: false, armed: true, seen: true, reduced: false })).toBe(true);
});
test('conteúdo existe sem JS e com redução de movimento', () => {
  expect(isMotionContentVisible({ firstPaint: false, armed: false, seen: false, reduced: false })).toBe(true);
  expect(isMotionContentVisible({ firstPaint: false, armed: true, seen: false, reduced: true })).toBe(true);
});

// Protect both text candidates while retaining motion outside the critical hero copy.
test('S&S and Miro Tech scope first paint to critical hero title and lead', () => {
  for (const file of ['SsConsPage.tsx', 'MiroTechPage.tsx']) {
    const source = readFileSync(new URL('../../src/components/site/' + file, import.meta.url), 'utf8');
    const firstPaint = source.match(/<MotionFirstPaint>\s*<h1\b[\s\S]*?<\/MotionFirstPaint>/g);
    expect(firstPaint).toHaveLength(1);
    expect(firstPaint?.[0]).toContain('field="heroSubheadline"');
    expect(source).toContain('<MotionStagger');
  }
});

// The four homogeneous text rows may each become LCP depending on viewport and copy.
test('Brecho Sao Francisco protects all list text while retaining hover treatments', () => {
  const source = readFileSync(new URL('../../src/components/site/BrechoSaoFranciscoPage.tsx', import.meta.url), 'utf8');
  const list = source.match(/<MotionFirstPaint>\s*<ol\b[\s\S]*?<\/ol>\s*<\/MotionFirstPaint>/)?.[0];
  expect(list).toBeDefined();
  expect(list).toContain('araras.map((item)');
  expect(list).toContain('key={item.numero}');
  expect(list).toContain('{item.texto}');
  expect(list).toContain('group-hover:translate-x-1');
  expect(list).not.toContain('delay={');
});
