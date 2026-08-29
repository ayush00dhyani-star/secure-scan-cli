import { scanDirectory } from './scanner';
import { toHuman, toJson } from './report';

const defaultPatterns = [
  // AWS Access Key ID
  'AKIA[0-9A-F]{16}',
  // Bearer token
  'Bearer\\s+[A-Za-z0-9_\\-.=]{20,}',
  // Private key start
  '-----BEGIN (?:RSA )?PRIVATE KEY-----',
  // Common password assignment
  '(?:password|passwd|pwd)\\s*[:=]\\s*[\'"][^\'"],{6,}[\'"]',
  // Slack token
  'xox[baprs]-[A-Za-z0-9-]+',
  // GitHub legacy token
  'ghp_[A-Za-z0-9]{36,}',
  // OpenAI API key
  'sk-[A-Za-z0-9_-]{20,}',
];

export async function main(args: string[] = process.argv.slice(2)): Promise<number> {
  const root = args.length > 0 ? args[0] : '.';
  const format = args.includes('--json') ? 'json' : 'human';
  const directory = root === '--json' ? '.' : root;
  const findings = await scanDirectory(directory, defaultPatterns);
  const output = format === 'json' ? toJson(findings) : toHuman(findings);
  process.stdout.write(`${output}\n`);
  return findings.length > 0 ? 1 : 0;
}

if (process.argv[1]?.includes('secure-scan-cli')) {
  await main();
}
