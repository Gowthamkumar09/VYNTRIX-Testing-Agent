# VYNTRIX-Testing-Agent

[![VYNTRIX Ecosystem](https://img.shields.io/badge/VYNTRIX-Autonomous%20Agent-22D3EE)](https://github.com/Gowthamkumar09/VYNTRIX)
[![CI](https://github.com/Gowthamkumar09/VYNTRIX-Testing-Agent/actions/workflows/ci.yml/badge.svg)](https://github.com/Gowthamkumar09/VYNTRIX-Testing-Agent/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

> **Developed and maintained by VYNTRIX AI.**  
> Part of the [VYNTRIX Autonomous Engineering Ecosystem](https://github.com/Gowthamkumar09/VYNTRIX).

## Overview

Discovers and runs Node.js test suites in isolated subprocesses and reports exact pass/fail metrics.

## Capabilities

- Discovers *.test.mjs / *.test.js files recursively
- Executes node --test and returns structured pass/fail exit verification

## Architecture

```text
VYNTRIX-Testing-Agent/
├── src/
│   ├── agent.mjs          # Core autonomous agent implementation
│   └── cli.mjs            # CLI execution runner
├── test/
│   └── agent.test.mjs     # Automated verification suite (node:test)
├── .github/workflows/ci.yml
├── .env.example
└── package.json
```

## Installation

```bash
git clone https://github.com/Gowthamkumar09/VYNTRIX-Testing-Agent.git
cd VYNTRIX-Testing-Agent
cp .env.example .env
npm test
```

## Usage Example

```javascript
import { discoverTests } from './src/agent.mjs';
console.log(discoverTests('.'));
```

CLI execution:

```bash
node src/cli.mjs '{}'
```

## Technologies

- Node.js 24
- node:test
- node:child_process

## License

MIT License — Developed and maintained by VYNTRIX AI.
