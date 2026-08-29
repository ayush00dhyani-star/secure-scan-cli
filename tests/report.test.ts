import { describe, expect, it } from 'vitest';
import { toJson, toHuman } from '../src/report';

describe('SecureScan reports', () => {
  const finding = {
    rule: 'secret:aws',
    severity: 'critical' as const,
    file: 'src/config.ts',
    line: 1,
    message: 'Hardcoded secret detected',
  };

  it('renders JSON output', () => {
    const output = toJson([finding]);
    expect(JSON.parse(output)).toEqual([finding]);
  });

  it('renders human output with severity, file, and line', () => {
    const output = toHuman([finding]);
    expect(output).toContain('[CRITICAL]');
    expect(output).toContain('src/config.ts');
    expect(output).toContain('line 1');
  });
});
