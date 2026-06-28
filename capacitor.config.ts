import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'vn.baolongscrap.app',
  appName: 'Bảo Long Scrap',
  webDir: 'out',
  server: {
    url: 'https://baolongscrap.vn',
    cleartext: true
  }
};

export default config;
