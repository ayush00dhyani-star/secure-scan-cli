# SecureScan CLI

SecureScan is a privacy-first source-code scanner that detects hardcoded secrets in local projects. It runs entirely on your machine and does not upload your code anywhere.

## Features

- Detects AWS access keys, bearer tokens, private keys, Slack tokens, GitHub tokens, OpenAI API keys, and common password assignments
- Reports severity, file, line, and rule
- Outputs human-readable or JSON results
- Ignores `node_modules`, `dist`, `build`, `coverage`, `.git`, and `.next`

## Install

```bash
npm install
```

## Use

```bash
npm exec -- node --loader ts-node/esm src/index.ts .
```

Human-readable output:

```bash
npm exec -- node --loader ts-node/esm src/index.ts .
```

JSON output:

```bash
npm exec -- node --loader ts-node/esm src/index.ts . --json
```

## Test

```bash
npm test
```

## Build

```bash
npm run build
```

## CI example

Add this to your GitHub Actions workflow:

```yaml
- name: SecureScan CLI
  run: npm test --workspace apps/secure-scan-cli
```

## Privacy

SecureScan only reads local files and writes to your terminal or CI log. It never sends source code to an external service.
