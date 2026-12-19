import { execFile } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);

export function discoverTests(rootDir) {
  const found = [];
  const walk = (d) => {
    if (!fs.existsSync(d)) return;
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      if (['node_modules', '.git', 'dist'].includes(e.name)) continue;
      const full = path.join(d, e.name);
      if (e.isDirectory()) walk(full);
      else if (/\.test\.(m?js)$/.test(e.name)) found.push(full);
    }
  };
  walk(rootDir);
  return found;
}

export async function runAgent(input = {}) {
  const rootDir = path.resolve(input.targetDir || process.cwd());
  const tests = discoverTests(rootDir);
  if (tests.length === 0) return { status: 'completed', testFiles: 0, passed: false, output: 'No test files found.' };
  if (input.dryRun) return { status: 'completed', testFiles: tests.length, files: tests };
  try {
    const { stdout, stderr } = await execFileAsync(process.execPath, ['--test', ...tests], { cwd: rootDir, timeout: 30000 });
    return { status: 'completed', testFiles: tests.length, passed: true, output: (stdout + '\n' + stderr).trim() };
  } catch (err) {
    return { status: 'failed', testFiles: tests.length, passed: false, output: String(err.stdout || err.message) };
  }
}