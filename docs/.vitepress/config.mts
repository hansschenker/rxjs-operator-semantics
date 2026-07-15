import { defineConfig } from 'vitepress';
import sidebar from './sidebar.generated.json';

export default defineConfig({
  base: '/rxjs-operator-semantics/',
  title: 'RxJS Operator Semantics',
  description: 'Behavior descriptions generated from RxJS operator semantic fingerprints.',
  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Operators', link: '/operators/' },
    ],
    sidebar,
    search: { provider: 'local' },
    outline: { level: [2, 3] },
  },
});
