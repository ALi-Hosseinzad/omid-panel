import { type InternalAxiosRequestConfig } from 'axios';

import { env } from '@/config/env';
import { httpClient } from '@/services/http';
import { useAuthStore } from '@/store/useAuthStore';

import { login, logout } from './api';

it('uses v1 login and sends the logout token only in the authorization header', async () => {
  const adapter = httpClient.defaults.adapter;
  const token = useAuthStore.getState().token;
  const requests: InternalAxiosRequestConfig[] = [];
  httpClient.defaults.adapter = async (config) => {
    requests.push(config);
    return { config, status: 200, statusText: 'OK', headers: {}, data: { data: true } };
  };
  try {
    const credentials = {
      userName: 'test',
      password: 'example',
      captchaToken: crypto.randomUUID(),
      captchaValue: '12345',
    };
    await login(credentials);
    useAuthStore.setState({ token: 'test-session' });
    await logout();
    const [start, end] = requests;
    expect(start.baseURL).toBe(new URL(env.apiBaseUrl, window.location.origin).origin);
    expect(start.url).toBe('/api/v1/authentication/login');
    expect(start.headers.has('x-api-version')).toBe(false);
    expect(JSON.parse(start.data)).toEqual(credentials);
    expect(end.method).toBe('post');
    expect(end.url).toBe('/api/v1/authentication/logout');
    expect(end.params).toBeUndefined();
    expect(end.headers.Authorization).toBe('Bearer test-session');
  } finally {
    httpClient.defaults.adapter = adapter;
    useAuthStore.setState({ token });
  }
});
