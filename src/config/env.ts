export type AppEnv = 'development' | 'staging' | 'production';

const readEnv = (key: keyof ImportMetaEnv, fallback = ''): string => {
  const value = import.meta.env[key] as string | undefined;
  return value ?? fallback;
};

export const isAuthenticationV1 = (path: string) => path.startsWith('/api/v1/authentication/');

export const env = {
  appEnv: readEnv('VITE_APP_ENV', 'development') as AppEnv,
  appTitle: readEnv('VITE_APP_TITLE', 'سامانه امید'),
  apiBaseUrl: readEnv('VITE_API_BASE_URL'),
  apiTimeout: Number(readEnv('VITE_API_TIMEOUT', '30000')),
  enableMock: readEnv('VITE_ENABLE_MOCK') === 'true',
  isDev: import.meta.env.DEV,
} as const;

export const apiBaseFor = () => env.apiBaseUrl;
