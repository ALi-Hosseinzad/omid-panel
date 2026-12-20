import { getResponse } from 'msw';

import { ENDPOINTS } from '@/constant/endpoints';

import { api } from '../utils';

import { handlers } from './index';

describe('mock handlers', () => {
  it('falls back to the generated mock for endpoints without a manual handler', async () => {
    const response = await getResponse(
      handlers,
      new Request(
        new URL(api('/identity/UserManagement/Accesses?Page=1&PageSize=5'), location.origin),
      ),
    );
    expect(response?.status).toBe(200);
  });

  it('prefers the manual mock when one exists', async () => {
    const captchaResponse = await getResponse(
      handlers,
      new Request(new URL(api(ENDPOINTS.AUTH.CAPTCHA), location.origin)),
    );
    const captchaBody = (await captchaResponse?.json()) as {
      token: string;
      image: string;
    };
    expect(captchaBody.image).toMatch(/^iVBOR/);
    expect(captchaBody.token).toBeTruthy();

    const response = await getResponse(
      handlers,
      new Request(new URL(api(ENDPOINTS.AUTH.LOGIN), location.origin), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userName: 'admin',
          password: 'admin',
          captchaToken: captchaBody.token,
          captchaValue: '24125',
        }),
      }),
    );
    const body = (await response?.json()) as {
      isSuccess: boolean;
      data: { mustChangePassword?: boolean };
    };
    expect(body.isSuccess).toBe(true);
    expect(body.data.mustChangePassword).toBeDefined();
  });
});
