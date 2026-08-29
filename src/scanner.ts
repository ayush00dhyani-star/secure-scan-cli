import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

export type Severity = 'low' | 'medium' | 'high' | 'critical';

export type Finding = {
  rule: string;
  severity: Severity;
  file: string;
  line: number;
  message: string;
};

const ignoredDirectories = new Set(['node_modules', 'dist', 'build', 'coverage', '.git', '.next']);

export async function scanDirectory(root: string, patterns: string[]): Promise<Finding[]> {
  const findings: Finding[] = [];
  const files = await collectFiles(root);
  const regexes = patterns.map((pattern) => new RegExp(pattern, 'g'));

  for (const file of files) {
    const content = await readFile(file, 'utf8');
    const lines = content.split(/\r?\n/);

    lines.forEach((line, index) => {
      for (const regex of regexes) {
        regex.lastIndex = 0;
        if (regex.test(line)) {
          findings.push({
            rule: `secret:${regex.source}`,
            severity: 'critical',
            file,
            line: index + 1,
            message: 'Hardcoded secret detected',
          });
        }
      }
    });
  }

  return findings;
}

async function collectFiles(root: string): Promise<string[]> {
  const entries = await readdir(root, { withFileTypes: true });
  const files: string[] = [];

  for (const entry of entries) {
    const absolutePath = join(root, entry.name);

    if (entry.isDirectory()) {
      if (ignoredDirectories.has(entry.name)) continue;
      files.push(...await collectFiles(absolutePath));
      continue;
    }

    if (/\.(?:ts|tsx|js|jsx|json|ya?ml|env|txt|md)$/.test(entry.name)) {
      files.push(absolutePath);
    }
  }

  return files;
}
