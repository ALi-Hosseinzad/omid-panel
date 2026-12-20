import { type InternalAxiosRequestConfig } from 'axios';

import { authenticationMyPasswordPost, authenticationStepUpPost } from '@/api/generated/admin';
import { httpClient } from '@/services/http';
import { useAuthStore } from '@/store/useAuthStore';

import { changePassword, getCaptcha, login, logout, resendOtp, verifyOtp } from './api';

describe('Authentication v1', () => {
  const adapter = httpClient.defaults.adapter;
  let sent: InternalAxiosRequestConfig;

  beforeEach(() => {
    httpClient.defaults.adapter = (config) => {
      sent = config;
      return Promise.resolve({
        config,
        data: { data: { token: 'mock', base64Image: 'test' } },
        status: 200,
        statusText: 'OK',
        headers: {},
      });
    };
  });

  afterEach(() => {
    httpClient.defaults.adapter = adapter;
    useAuthStore.setState({ token: null });
  });

  it('submits the v1 login fields', async () => {
    const body = {
      userName: 'demo',
      password: 'example',
      captchaToken: crypto.randomUUID(),
      captchaValue: '12345',
    };
    await login(body);
    expect(sent.url).toBe('/api/v1/authentication/login');
    expect(sent.method).toBe('post');
    expect(sent.headers.get('x-api-version')).toBe('1');
    expect(JSON.parse(sent.data as string)).toEqual(body);
  });

  it('uses the v1 captcha, login password and OTP endpoints', async () => {
    const otpTracker = crypto.randomUUID();
    await getCaptcha();
    expect(sent.url).toBe('/api/v1/authentication/captcha');
    expect(sent.method).toBe('get');
    await changePassword({ otpTracker, newPassword: 'example' });
    expect(sent.url).toBe('/api/v1/authentication/login/change-password');
    await resendOtp(otpTracker);
    expect(sent.url).toBe('/api/v1/authentication/login/otp/resend');
    expect(JSON.parse(sent.data as string)).toEqual({ otpTracker });
    await expect(verifyOtp({ otpTracker, code: '123456' })).resolves.toEqual({ token: 'mock' });
    expect(sent.url).toBe('/api/v1/authentication/login/otp');
  });

  it('routes generated account password and step-up calls through v1', async () => {
    await authenticationMyPasswordPost({ currentPassword: 'old', newPassword: 'new' });
    expect(sent.url).toBe('/api/v1/authentication/my-password');
    await authenticationStepUpPost({ password: 'example' });
    expect(sent.url).toBe('/api/v1/authentication/step-up');
    expect(sent.headers.get('x-api-version')).toBe('1');
    expect(JSON.parse(sent.data as string)).toEqual({ password: 'example' });
  });

  it('logs out with a bearer header and no token in the URL or body', async () => {
    useAuthStore.setState({ token: 'example' });
    await logout();
    expect(sent.method).toBe('post');
    expect(sent.url).toBe('/api/v1/authentication/logout');
    expect(sent.params).toBeUndefined();
    expect(sent.data).toBeUndefined();
    expect(sent.headers.Authorization).toBe('Bearer example');
  });
});
