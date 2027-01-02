import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.mulkiyeakademi.kaymakamlik2026',
  appName: 'Makama Doğru',
  webDir: 'dist',
  server: {
    url: 'https://makamadogru.popaholicstv.com',
    androidScheme: 'https',
    errorPath: 'offline.html',
    allowNavigation: ['makamadogru.popaholicstv.com'],
  },
  android: {
    backgroundColor: '#162534',
    allowMixedContent: false,
    captureInput: true,
    webContentsDebuggingEnabled: false,
  },
};

export default config;
