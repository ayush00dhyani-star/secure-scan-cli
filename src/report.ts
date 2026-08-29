import type { Finding } from './scanner';

export function toJson(findings: Finding[]): string {
  return JSON.stringify(findings, null, 2);
}

export function toHuman(findings: Finding[]): string {
  if (findings.length === 0) return 'No findings.';

  return findings
    .map((finding) => `[${finding.severity.toUpperCase()}] ${finding.file} line ${finding.line}: ${finding.message} (${finding.rule})`)
    .join('\n');
}
