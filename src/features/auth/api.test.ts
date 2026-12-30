import { type InternalAxiosRequestConfig } from 'axios';

import { env } from '@/config/env';
import { ENDPOINTS } from '@/constant/endpoints';
import { httpClient } from '@/services/http';
import { useAuthStore } from '@/store/useAuthStore';

import { getCaptcha, login, logout } from './api';

it('uses v1 login and sends the token only in the authorization header', async () => {
  const adapter = httpClient.defaults.adapter;
  const token = useAuthStore.getState().token;
  const requests: InternalAxiosRequestConfig[] = [];
  httpClient.defaults.adapter = async (config) => {
    requests.push(config);
    return { config, status: 200, statusText: 'OK', headers: {}, data: { data: true } };
  };
  useAuthStore.setState({ token: null });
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
    expect(start.baseURL).toBe(env.apiBaseUrl);
    expect(start.url).toBe(ENDPOINTS.AUTH.LOGIN);
    expect(start.headers.has('x-api-version')).toBe(true);
    expect(start.headers.has('Authorization')).toBe(false);
    expect(JSON.parse(start.data)).toEqual(credentials);
    expect(end.method).toBe('post');
    expect(end.url).toBe(ENDPOINTS.AUTH.LOGOUT);
    expect(end.params).toBeUndefined();
    expect(end.headers.Authorization).toBe('Bearer test-session');
  } finally {
    httpClient.defaults.adapter = adapter;
    useAuthStore.setState({ token });
  }
});

describe('v1 authentication responses', () => {
  const adapter = httpClient.defaults.adapter;
  const token = crypto.randomUUID();
  const image = 'iVBORw0KGgoAAAANSUhEUgAAANwAAABQCAYAAAByKBsi';
  const respondWith = (data: unknown) => {
    httpClient.defaults.adapter = async (config) => ({
      config,
      status: 200,
      statusText: 'OK',
      headers: {},
      data,
    });
  };

  afterEach(() => {
    httpClient.defaults.adapter = adapter;
  });

  it('maps the captcha PNG and its matching login token', async () => {
    respondWith({ data: { image, token } });
    await expect(getCaptcha()).resolves.toEqual({
      captchaToken: token,
      image: `data:image/png;base64,${image}`,
    });
  });

  it('rejects a 200 response whose isSuccess is false', async () => {
    respondWith({ isSuccess: false, statusCode: 0, error: { message: 'x' }, data: null });
    await expect(getCaptcha()).rejects.toMatchObject({
      response: { data: { error: { message: 'x' } } },
    });
  });
});
