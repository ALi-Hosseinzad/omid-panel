import { type InternalAxiosRequestConfig } from 'axios';

import { env } from '@/config/env';
import { httpClient } from '@/services/http';
import { useAuthStore } from '@/store/useAuthStore';

import { getCaptcha, login, logout, verifyOtp } from './api';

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

  it.each([{ image, token }, { data: { image, token } }])(
    'maps the captcha PNG and its matching login token (case %#)',
    async (body) => {
      respondWith(body);
      await expect(getCaptcha()).resolves.toEqual({
        captchaToken: token,
        image: `data:image/png;base64,${image}`,
      });
    },
  );

  it('rejects a 200 response whose isSuccess is false', async () => {
    respondWith({ isSuccess: false, statusCode: 0, error: { message: 'x' }, data: null });
    await expect(getCaptcha()).rejects.toMatchObject({
      response: { data: { error: { message: 'x' } } },
    });
  });

  it('keeps direct login and OTP responses when no data envelope is present', async () => {
    const otpTracker = crypto.randomUUID();
    respondWith({ otpTracker, mustChangePassword: false });
    await expect(
      login({ userName: 'test', password: 'example', captchaToken: token, captchaValue: '12345' }),
    ).resolves.toMatchObject({ otpTracker });
    respondWith({ token: 'test-session' });
    await expect(verifyOtp({ otpTracker, code: '123456' })).resolves.toEqual({
      token: 'test-session',
    });
  });
});
