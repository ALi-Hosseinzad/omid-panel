import { type PanelProfileDto } from './profile';
import { ENDPOINTS } from '@/constant/endpoints';
import { defaultErrorHandlers, http } from '@/services/http';

import {
  type AuthSessionResponse,
  type CaptchaResponse,
  type ChangePasswordRequest,
  type LoginRequest,
  type LoginResponse,
  type VerifyOtpRequest,
} from './types';

/** پیش از ورود، ۴۰۱ یعنی رد شدن درخواست (نه پایان نشست)؛ پیام سرور نمایش داده می‌شود */
const preLoginConfig = { onError: { 401: defaultErrorHandlers.default } };

export const login = (values: LoginRequest) =>
  http.post<LoginResponse, LoginRequest>(ENDPOINTS.AUTH.LOGIN, values, preLoginConfig);

export const getProfile = (signal?: AbortSignal) =>
  http.get<PanelProfileDto>(ENDPOINTS.AUTH.PROFILE, { signal });

export const changePassword = (values: ChangePasswordRequest) =>
  http.post(ENDPOINTS.AUTH.CHANGE_PASSWORD, values, preLoginConfig);

export const verifyOtp = async (values: VerifyOtpRequest) => {
  const data = await http.post<AuthSessionResponse | string>(
    ENDPOINTS.AUTH.VERIFY_OTP,
    values,
    preLoginConfig,
  );
  const token = typeof data === 'string' ? data : data.token;
  return { token };
};

export const resendOtp = (otpTracker: string) =>
  http.post<Partial<LoginResponse> | null>(
    ENDPOINTS.AUTH.RESEND_OTP,
    { otpTracker },
    preLoginConfig,
  );

/**
 * خروج؛ خطای آن نادیده گرفته می‌شود چون اطلاعات کاربر در هر حال پاک می‌شود
 * (۴۰۱ هم مودال پایان نشست را باز نمی‌کند).
 */
export const logout = () =>
  http.post<unknown>(ENDPOINTS.AUTH.LOGOUT, undefined, {
    silent: true,
    onError: { 401: () => undefined },
  });

export const getCaptcha = async (signal?: AbortSignal) => {
  const captcha = await http.get<CaptchaResponse>(ENDPOINTS.AUTH.CAPTCHA, {
    onError: { 401: defaultErrorHandlers.default },
    signal,
  });
  const token = typeof captcha?.token === 'string' ? captcha.token.trim() : '';
  const image = typeof captcha?.image === 'string' ? captcha.image.trim() : '';
  return { captchaToken: token, image: `data:image/png;base64,${image}` };
};
