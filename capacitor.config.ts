import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.ikys.app',
  appName: 'IKYS',
  webDir: 'public', 
  server: {
  url: 'https://ikys-uygulama-rjv9.vercel.app',
  cleartext: true
}
};

export default config;