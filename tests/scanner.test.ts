import { mkdtemp, mkdir, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { scanDirectory } from '../src/scanner';

describe('SecureScan scanner', () => {
  it('detects a hardcoded AWS access key', async () => {
    const root = await mkdtemp(join(tmpdir(), 'secure-scan-'));
    await mkdir(join(root, 'src'), { recursive: true });
    const file = join(root, 'src', 'config.ts');
    await writeFile(file, 'const accessKey = "AKIA1234567890ABCDEF";\n', 'utf8');

    const findings = await scanDirectory(root, ['AKIA[0-9A-F]{16}']);

    expect(findings).toHaveLength(1);
    expect(findings[0].severity).toBe('critical');
    expect(findings[0].file.replace(/\\/g, '/')).toContain('src/config.ts');
    expect(findings[0].line).toBe(1);
    expect(findings[0].message).toBe('Hardcoded secret detected');
  });
});
