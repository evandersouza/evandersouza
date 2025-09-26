const fs = require('fs');
const path = require('path');

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, 'src');
const TRANSLATION_FILES = ['dictionary.ts', 'extra.ts'];

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name.startsWith('.')) continue;
      files.push(...walk(fullPath));
    } else {
      files.push(fullPath);
    }
  }
  return files;
}

const EXTENSIONS = new Set(['.ts', '.tsx', '.js', '.jsx']);
const usageKeys = new Set();
const usageMap = new Map();
const files = walk(SRC_DIR);
const simpleRegex = /t(?:\?|)\(\s*['\"]([^'\"`]+)['\"]\s*\)/g;
const templateRegex = /t(?:\?|)\(\s*`([^`]+)`\s*\)/g;

function addUsage(key, file) {
  if (!key) return;
  const normalised = key.trim();
  usageKeys.add(normalised);
  const rel = path.relative(ROOT, file).replace(/\\/g, '/');
  if (!usageMap.has(normalised)) {
    usageMap.set(normalised, new Set());
  }
  usageMap.get(normalised).add(rel);
}

for (const file of files) {
  const ext = path.extname(file);
  if (!EXTENSIONS.has(ext)) continue;
  const text = fs.readFileSync(file, 'utf8');
  let match;
  while ((match = simpleRegex.exec(text))) {
    addUsage(match[1], file);
  }
  while ((match = templateRegex.exec(text))) {
    addUsage(match[1], file);
  }
}

const dictionaryKeys = new Set();
const dictRegex = /"([^"]+)":\s*\{/g;

for (const name of TRANSLATION_FILES) {
  const fullPath = path.join(ROOT, 'src', 'i18n', name);
  if (!fs.existsSync(fullPath)) continue;
  const text = fs.readFileSync(fullPath, 'utf8');
  let match;
  while ((match = dictRegex.exec(text))) {
    dictionaryKeys.add(match[1]);
  }
}

const missing = [...usageKeys].filter((key) => !dictionaryKeys.has(key)).sort();
const dynamicKeys = missing.filter((key) => key.includes('${'));
const realMissing = missing.filter((key) => !key.includes('${'));
const unused = [...dictionaryKeys].filter((key) => !usageKeys.has(key)).sort();

console.log(`Missing translations: ${realMissing.length}`);
for (const key of realMissing) {
  console.log(`  - ${key}`);
  const files = usageMap.get(key);
  if (files) {
    for (const file of [...files].sort()) {
      console.log(`      * ${file}`);
    }
  }
}

if (dynamicKeys.length > 0) {
  console.log('');
  console.log(`Dynamic keys (check runtime values): ${dynamicKeys.length}`);
  for (const key of dynamicKeys) {
    console.log(`  - ${key}`);
    const files = usageMap.get(key);
    if (files) {
      for (const file of [...files].sort()) {
        console.log(`      * ${file}`);
      }
    }
  }
}

console.log('');
console.log(`Possibly unused translations: ${unused.length}`);
for (const key of unused) {
  console.log(`  - ${key}`);
}


