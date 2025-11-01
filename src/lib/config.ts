// Configuration centralisée pour l'application
// Pour la production, modifiez ces valeurs directement ou utilisez un fichier de config JSON

export const config = {
  api: {
    baseUrl: 'https://api.kom-b.com',
    timeout: 30000,
  },
  auth: {
    tokenKey: 'kom_b_auth_token',
    refreshTokenKey: 'kom_b_refresh_token',
    sessionTimeout: 3600000, // 1 hour in ms
  },
  app: {
    name: 'KOM-B',
    description: 'De la plantation à votre table, en toute simplicité',
    version: '1.0.0',
  },
  contact: {
    email: 'kom_b@gmail.com',
    phone: '677 777 777',
    address: 'Yaoundé ...',
  },
  social: {
    facebook: 'https://facebook.com/komb',
    twitter: 'https://twitter.com/komb',
    instagram: 'https://instagram.com/komb',
    youtube: 'https://youtube.com/komb',
  },
  appStores: {
    googlePlay: 'https://play.google.com/store',
    appStore: 'https://apps.apple.com',
  },
} as const;
