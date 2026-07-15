// Generates the VitePress docs under docs/ from rxjs-operator-behaviors.md.
// Cross-validates operator names and coordinates against operator-profiles.json
// (the validation step described in generate-operator-semantics.md).
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const docsDir = path.join(root, 'docs');
const operatorsDir = path.join(docsDir, 'operators');

// Official RxJS documentation categories, in display order.
const CATEGORIES = [
  [
    'Creation',
    [
      'ajax',
      'bindCallback',
      'bindNodeCallback',
      'defer',
      'empty',
      'from',
      'fromEvent',
      'fromEventPattern',
      'generate',
      'interval',
      'of',
      'range',
      'throwError',
      'timer',
      'iif',
    ],
  ],
  [
    'Join Creation',
    ['combineLatest', 'concat', 'forkJoin', 'merge', 'partition', 'race', 'zip'],
  ],
  [
    'Transformation',
    [
      'buffer',
      'bufferCount',
      'bufferTime',
      'bufferToggle',
      'bufferWhen',
      'concatMap',
      'concatMapTo',
      'exhaust',
      'exhaustMap',
      'expand',
      'groupBy',
      'map',
      'mapTo',
      'mergeMap',
      'mergeMapTo',
      'mergeScan',
      'pairwise',
      'pluck',
      'scan',
      'switchScan',
      'switchMap',
      'switchMapTo',
      'window',
      'windowCount',
      'windowTime',
      'windowToggle',
      'windowWhen',
    ],
  ],
  [
    'Filtering',
    [
      'audit',
      'auditTime',
      'debounce',
      'debounceTime',
      'distinct',
      'distinctUntilChanged',
      'distinctUntilKeyChanged',
      'elementAt',
      'filter',
      'first',
      'ignoreElements',
      'last',
      'sample',
      'sampleTime',
      'single',
      'skip',
      'skipLast',
      'skipUntil',
      'skipWhile',
      'take',
      'takeLast',
      'takeUntil',
      'takeWhile',
      'throttle',
      'throttleTime',
    ],
  ],
  [
    'Join',
    [
      'combineLatestAll',
      'concatAll',
      'exhaustAll',
      'mergeAll',
      'switchAll',
      'startWith',
      'withLatestFrom',
    ],
  ],
  [
    'Multicasting',
    ['multicast', 'publish', 'publishBehavior', 'publishLast', 'publishReplay', 'share'],
  ],
  ['Error Handling', ['catchError', 'retry', 'retryWhen']],
  [
    'Utility',
    [
      'tap',
      'delay',
      'delayWhen',
      'dematerialize',
      'materialize',
      'observeOn',
      'subscribeOn',
      'timeInterval',
      'timestamp',
      'timeout',
      'timeoutWith',
      'toArray',
    ],
  ],
  ['Conditional and Boolean', ['defaultIfEmpty', 'every', 'find', 'findIndex', 'isEmpty']],
  ['Mathematical and Aggregate', ['count', 'max', 'min', 'reduce']],
];

function fail(message) {
  console.error(`generate-docs: ${message}`);
  process.exit(1);
}

const source = await readFile(path.join(root, 'rxjs-operator-behaviors.md'), 'utf8');
const profiles = JSON.parse(
  await readFile(path.join(root, 'operator-profiles.json'), 'utf8'),
);

const sections = source.split(/\n(?=## )/);

const legendSection = sections.find((s) => s.startsWith('## Semantic coordinate legend'));
const howToSection = sections.find((s) => s.startsWith('## How to read an operator profile'));
if (!legendSection || !howToSection) fail('legend or how-to-read section missing from source');

const legend = new Map();
for (const [, num, action] of legendSection.matchAll(/^\|\s*(\d+)\s*\|\s*([^|]+?)\s*\|$/gm)) {
  if (!/^\d+$/.test(num)) continue;
  legend.set(Number(num), action);
}
if (legend.size !== 12) fail(`expected 12 legend entries, parsed ${legend.size}`);

const operators = new Map();
for (const section of sections) {
  const heading = section.match(/^## `(\w+)`/);
  if (!heading) continue;
  const name = heading[1];
  const fingerprint = section.match(/^`(\w+) → \{([\d,\s]*)\}`$/m);
  if (!fingerprint || fingerprint[1] !== name) fail(`no fingerprint line for ${name}`);
  const coordinates = fingerprint[2]
    .split(',')
    .map((n) => n.trim())
    .filter(Boolean)
    .map(Number);
  const body = section.slice(section.indexOf(fingerprint[0]) + fingerprint[0].length).trim();
  operators.set(name, { name, coordinates, body, fingerprintLine: fingerprint[0] });
}

// Validate against operator-profiles.json: same operators, same coordinates.
const profileNames = new Set(profiles.map((p) => p.operator));
for (const name of operators.keys()) {
  if (!profileNames.has(name)) fail(`${name} is in behaviors.md but not operator-profiles.json`);
}
for (const profile of profiles) {
  const op = operators.get(profile.operator);
  if (!op) fail(`${profile.operator} is in operator-profiles.json but not behaviors.md`);
  if (JSON.stringify(op.coordinates) !== JSON.stringify(profile.coordinates)) {
    fail(`coordinate mismatch for ${profile.operator}`);
  }
  for (const coordinate of op.coordinates) {
    if (!legend.has(coordinate)) fail(`unknown coordinate ${coordinate} on ${profile.operator}`);
  }
}

// Validate the category map covers exactly the documented operators.
const categorized = new Set(CATEGORIES.flatMap(([, names]) => names));
for (const name of operators.keys()) {
  if (!categorized.has(name)) fail(`${name} has no category in generate-docs.mjs`);
}
for (const name of categorized) {
  if (!operators.has(name)) fail(`category map lists unknown operator ${name}`);
}

await mkdir(operatorsDir, { recursive: true });

// Per-operator pages.
for (const op of operators.values()) {
  const coordinateChips = op.coordinates
    .map((c) => `[${c} · ${legend.get(c)}](/#semantic-coordinate-legend)`)
    .join(' — ');
  const page = [
    '---',
    `title: ${op.name}`,
    `description: 'RxJS operator ${op.name} — semantic fingerprint {${op.coordinates.join(', ')}}'`,
    '---',
    '',
    `# \`${op.name}\``,
    '',
    op.fingerprintLine,
    '',
    ...(op.coordinates.length ? [`**Coordinates:** ${coordinateChips}`, ''] : []),
    op.body,
    '',
  ].join('\n');
  await writeFile(path.join(operatorsDir, `${op.name}.md`), page);
}

// Category overview page.
const overview = [
  '---',
  'title: Operators',
  '---',
  '',
  '# Operators',
  '',
  `${operators.size} RxJS operators grouped by their official documentation category. ` +
    'Each fingerprint is the set of semantic coordinates the operator must coordinate — ' +
    'see the [legend](/#semantic-coordinate-legend).',
  '',
];
for (const [category, names] of CATEGORIES) {
  overview.push(`## ${category}`, '', '| Operator | Fingerprint |', '|---|---|');
  for (const name of names) {
    const op = operators.get(name);
    overview.push(`| [\`${name}\`](./${name}.md) | \`{${op.coordinates.join(', ')}}\` |`);
  }
  overview.push('');
}
await writeFile(path.join(operatorsDir, 'index.md'), overview.join('\n'));

// Home page: hero plus the legend and how-to-read sections from the source.
const home = [
  '---',
  'layout: home',
  'hero:',
  '  name: RxJS Operator Semantics',
  `  tagline: Behavior descriptions generated from semantic fingerprints for ${operators.size} RxJS operators`,
  '  actions:',
  '    - theme: brand',
  '      text: Browse operators',
  '      link: /operators/',
  '---',
  '',
  legendSection.trim(),
  '',
  howToSection.trim(),
  '',
].join('\n');
await writeFile(path.join(docsDir, 'index.md'), home);

// Sidebar consumed by .vitepress/config.mts.
const sidebar = [
  { text: 'Overview', link: '/operators/' },
  ...CATEGORIES.map(([category, names]) => ({
    text: `${category} (${names.length})`,
    collapsed: true,
    items: names.map((name) => ({ text: name, link: `/operators/${name}` })),
  })),
];
await writeFile(
  path.join(docsDir, '.vitepress', 'sidebar.generated.json'),
  JSON.stringify(sidebar, null, 2) + '\n',
);

console.log(`generate-docs: wrote ${operators.size} operator pages, overview, home, and sidebar`);
