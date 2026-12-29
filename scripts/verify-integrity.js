const fs = require('fs');
const path = require('path');

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(full);
    return entry.name.endsWith('.js') ? [full] : [];
  });
}

const files = ['App.js', 'index.js', ...walk('src')];
const errors = [];

// 1. Check all relative imports resolve
for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  const importRegex = /(?:from|import)\s+['"](\.[^'"]+)['"]/g;
  let m;
  while ((m = importRegex.exec(content)) !== null) {
    const rel = m[1];
    const base = path.resolve(path.dirname(file), rel);
    const exists = [base, `${base}.js`, `${base}.json`, path.join(base, 'index.js')].some((p) =>
      fs.existsSync(p)
    );
    if (!exists) errors.push(`MISSING IMPORT in ${file}: ${rel}`);
  }
}

// 2. Check all navigation.navigate('RouteName') match AppNavigator routes
const navSource = fs.readFileSync(path.join('src', 'navigation', 'AppNavigator.js'), 'utf8');
const validRoutes = new Set([...navSource.matchAll(/name="([^"]+)"/g)].map((m) => m[1]));
for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  for (const m of content.matchAll(/navigate\(['"]([^'"]+)['"]/g)) {
    if (!validRoutes.has(m[1])) {
      errors.push(`INVALID ROUTE in ${file}: ${m[1]}`);
    }
  }
}

// 3. Check all static t('key') references exist in en.js
const enSource = fs.readFileSync(path.join('src', 'translations', 'en.js'), 'utf8');
const en = new Function(`${enSource.replace(/^export default\s+/, 'return ')}`)();
const getKey = (obj, k) => k.split('.').reduce((acc, part) => (acc ? acc[part] : undefined), obj);

for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  for (const m of content.matchAll(/\bt\(['"]([a-zA-Z0-9_.]+)['"]/g)) {
    if (getKey(en, m[1]) === undefined) {
      errors.push(`MISSING TRANSLATION KEY in ${file}: ${m[1]}`);
    }
  }
}

// 4. Check all relatedTopicId references resolve in fraudTopics.js
const fraudSrc = fs.readFileSync(path.join('src', 'data', 'fraudTopics.js'), 'utf8');
const topicIds = new Set([...fraudSrc.matchAll(/id:\s*'([^']+)'/g)].map((m) => m[1]));
for (const dataFile of ['src/data/advisories.js', 'src/data/guidanceScenarios.js']) {
  const content = fs.readFileSync(dataFile, 'utf8');
  for (const m of content.matchAll(/relatedTopicId:\s*'([^']+)'/g)) {
    if (!topicIds.has(m[1])) {
      errors.push(`INVALID relatedTopicId in ${dataFile}: ${m[1]}`);
    }
  }
}

// 5. Check app.json asset paths exist
const appJson = JSON.parse(fs.readFileSync('app.json', 'utf8'));
for (const assetPath of [
  appJson.expo.icon,
  appJson.expo.splash?.image,
  appJson.expo.android?.adaptiveIcon?.foregroundImage,
]) {
  if (assetPath && !fs.existsSync(assetPath)) {
    errors.push(`MISSING ASSET in app.json: ${assetPath}`);
  }
}

// 6. Check MessageAnalyzer / URLChecker never import Linking or fetch
for (const safeFile of [
  'src/logic/messageAnalyzer.js',
  'src/logic/urlAnalyzer.js',
  'src/screens/URLCheckerScreen.js',
]) {
  const content = fs.readFileSync(safeFile, 'utf8');
  if (/Linking|fetch\(|axios/i.test(content)) {
    errors.push(`SAFETY VIOLATION in ${safeFile}: unexpected Linking/network reference`);
  }
}

console.log(`Checked ${files.length} files, ${validRoutes.size} routes, ${topicIds.size} fraud topics.`);
if (errors.length > 0) {
  console.error('INTEGRITY ERRORS:\n' + errors.map((e) => ' - ' + e).join('\n'));
  process.exit(1);
}
console.log('ALL INTEGRITY CHECKS PASSED.');
