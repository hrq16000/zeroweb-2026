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

// Keep the LCP title visible without disabling below-the-fold motion.
test('S&S and Miro Tech scope first paint to their critical titles', () => {
  for (const file of ['SsConsPage.tsx', 'MiroTechPage.tsx']) {
    const source = readFileSync(new URL('../../src/components/site/' + file, import.meta.url), 'utf8');
    const firstPaint = source.match(/<MotionFirstPaint>\s*<h1\b[\s\S]*?<\/h1>\s*<\/MotionFirstPaint>/g);
    expect(firstPaint).toHaveLength(1);
    expect(source).toContain('<MotionStagger');
  }
});

// Only the first above-the-fold list entry opts out of delayed reveal.
test('Brecho Sao Francisco preserves first-row paint and later reveals', () => {
  const source = readFileSync(new URL('../../src/components/site/BrechoSaoFranciscoPage.tsx', import.meta.url), 'utf8');
  expect(source).toContain('const PaintBoundary = i === 0 ? MotionFirstPaint : Fragment;');
  expect(source).toMatch(/<PaintBoundary key=\{item\.numero\}>\s*<MotionReveal\s+as="li"/);
  expect(source).toContain('delay={i * 120}');
});
