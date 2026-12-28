import axios, { AxiosError, type AxiosResponse } from 'axios';
import { toast } from 'sonner';

import { apiBaseFor, env, isAuthenticationV1 } from '@/config/env';
import { useAuthStore } from '@/store/useAuthStore';
import { type ApiResponse } from '@/types/common';

import { handleHttpError } from './errorHandler';
import { getClientHeaders } from './headers';
import { type HttpError } from './types';

/**
 * در دانلود (responseType: 'blob') پاسخ خطا هم Blob است؛
 * اگر JSON باشد (قالب پاسخ بک‌اند) به شیء تبدیل می‌شود تا پیام خطا خوانده شود.
 */
const parseBlobError = async (error: HttpError) => {
  const data: unknown = error.response?.data;
  if (!error.response || !(data instanceof Blob)) return;
  try {
    error.response.data = JSON.parse(await data.text()) as typeof error.response.data;
  } catch {
    error.response.data = {};
  }
};

// پاسخ‌های احراز هویت v1 ممکن است مستقیماً یا داخل data برگردند.
export const unwrap = <T>({ data, config }: AxiosResponse<unknown>) => {
  if (data && typeof data === 'object' && 'data' in data) return data.data as T;
  return (isAuthenticationV1(config.url ?? '') && data !== '' ? data : undefined) as T;
};

export const httpClient = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: env.apiTimeout,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

/** توکن فقط از استور خوانده می‌شود و همراه هدرهای ثابت به همه درخواست‌ها اضافه می‌شود */
httpClient.interceptors.request.use((config) => {
  if (config.url && isAuthenticationV1(config.url)) {
    config.baseURL = apiBaseFor(config.url);
  } else {
    config.headers.set(getClientHeaders());
  }
  const { token } = useAuthStore.getState();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

httpClient.interceptors.response.use(
  async (response) => {
    // دانلودی که به‌جای فایل، JSON خطا با کد ۲۰۰ برگرداند
    const raw: unknown = response.data;
    if (raw instanceof Blob && raw.type.includes('json'))
      response.data = JSON.parse(await raw.text()) as unknown;
    const body = response.data as Partial<ApiResponse<unknown>> | null;
    // پاسخ ۲۰۰ با isSuccess=false هم خطاست و از همان error handler رد می‌شود
    if (body?.isSuccess === false) {
      const error: HttpError = new AxiosError(
        undefined,
        AxiosError.ERR_BAD_RESPONSE,
        response.config,
        response.request,
        response as HttpError['response'],
      );
      handleHttpError(error);
      return Promise.reject(error);
    }
    if (response.config.successToast && body?.message) toast.success(body.message);
    return response;
  },
  async (error: HttpError) => {
    await parseBlobError(error);
    handleHttpError(error);
    return Promise.reject(error);
  },
);
