import { defineConfig } from '@apps-in-toss/web-framework/config';

export default defineConfig({
  appName: 'nostalgia-gacha',
  web: {
    host: '0.0.0.0',
    port: 3016,
    commands: {
      dev: 'rsbuild dev',
      build: 'rsbuild build',
    },
  },
  permissions: [],
  outdir: 'dist',
  brand: {
    displayName: '추억 뽑기',
    icon: 'https://raw.githubusercontent.com/jino123413/app-logos/master/nostalgia-gacha.png',
    primaryColor: '#E87C5D',
    bridgeColorMode: 'basic',
  },
  webViewProps: {
    type: 'partner',
  },
});
