/**
 * تولید خودکار با Orval از روی OpenAPI — دستی ویرایش نشود (npm run api:generate)
 */
import {
  HttpResponse,
  delay,
  http
} from 'msw';
import type {
  HttpResponseResolver,
  PathParams,
  RequestHandlerOptions
} from 'msw';

import type {
  ChangeMyPasswordRequest,
  LoginChangePasswordRequest,
  LoginOtpRequest,
  LoginRequest,
  ResendLoginOtpRequest,
  StepUpRequest
} from '../adminApi.schemas';



export const getAuthenticationCaptchaGetMockHandler = (overrideResponse?: void | ((info: Parameters<HttpResponseResolver>[0]) => Promise<void> | void), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/authentication/captcha', async (info: Parameters<HttpResponseResolver>[0]) => {await delay(250);
  if (typeof overrideResponse === 'function') {await overrideResponse(info); }

    return new HttpResponse(null,
      { status: 200
      })
  }, options)
}

export const getAuthenticationLoginPostMockHandler = (overrideResponse?: void | ((info: Parameters<HttpResponseResolver<PathParams, LoginRequest>>[0]) => Promise<void> | void), options?: RequestHandlerOptions) => {
  return http.post<PathParams, LoginRequest>('*/api/v1/authentication/login', async (info: Parameters<HttpResponseResolver<PathParams, LoginRequest>>[0]) => {await delay(250);
  if (typeof overrideResponse === 'function') {await overrideResponse(info); }

    return new HttpResponse(null,
      { status: 200
      })
  }, options)
}

export const getAuthenticationLoginChangePasswordPostMockHandler = (overrideResponse?: void | ((info: Parameters<HttpResponseResolver<PathParams, LoginChangePasswordRequest>>[0]) => Promise<void> | void), options?: RequestHandlerOptions) => {
  return http.post<PathParams, LoginChangePasswordRequest>('*/api/v1/authentication/login/change-password', async (info: Parameters<HttpResponseResolver<PathParams, LoginChangePasswordRequest>>[0]) => {await delay(250);
  if (typeof overrideResponse === 'function') {await overrideResponse(info); }

    return new HttpResponse(null,
      { status: 200
      })
  }, options)
}

export const getAuthenticationLoginOtpPostMockHandler = (overrideResponse?: void | ((info: Parameters<HttpResponseResolver<PathParams, LoginOtpRequest>>[0]) => Promise<void> | void), options?: RequestHandlerOptions) => {
  return http.post<PathParams, LoginOtpRequest>('*/api/v1/authentication/login/otp', async (info: Parameters<HttpResponseResolver<PathParams, LoginOtpRequest>>[0]) => {await delay(250);
  if (typeof overrideResponse === 'function') {await overrideResponse(info); }

    return new HttpResponse(null,
      { status: 200
      })
  }, options)
}

export const getAuthenticationLoginOtpResendPostMockHandler = (overrideResponse?: void | ((info: Parameters<HttpResponseResolver<PathParams, ResendLoginOtpRequest>>[0]) => Promise<void> | void), options?: RequestHandlerOptions) => {
  return http.post<PathParams, ResendLoginOtpRequest>('*/api/v1/authentication/login/otp/resend', async (info: Parameters<HttpResponseResolver<PathParams, ResendLoginOtpRequest>>[0]) => {await delay(250);
  if (typeof overrideResponse === 'function') {await overrideResponse(info); }

    return new HttpResponse(null,
      { status: 200
      })
  }, options)
}

export const getAuthenticationLogoutPostMockHandler = (overrideResponse?: void | ((info: Parameters<HttpResponseResolver>[0]) => Promise<void> | void), options?: RequestHandlerOptions) => {
  return http.post('*/api/v1/authentication/logout', async (info: Parameters<HttpResponseResolver>[0]) => {await delay(250);
  if (typeof overrideResponse === 'function') {await overrideResponse(info); }

    return new HttpResponse(null,
      { status: 200
      })
  }, options)
}

export const getAuthenticationMyPasswordPostMockHandler = (overrideResponse?: void | ((info: Parameters<HttpResponseResolver<PathParams, ChangeMyPasswordRequest>>[0]) => Promise<void> | void), options?: RequestHandlerOptions) => {
  return http.post<PathParams, ChangeMyPasswordRequest>('*/api/v1/authentication/my-password', async (info: Parameters<HttpResponseResolver<PathParams, ChangeMyPasswordRequest>>[0]) => {await delay(250);
  if (typeof overrideResponse === 'function') {await overrideResponse(info); }

    return new HttpResponse(null,
      { status: 200
      })
  }, options)
}

export const getAuthenticationStepUpPostMockHandler = (overrideResponse?: void | ((info: Parameters<HttpResponseResolver<PathParams, StepUpRequest>>[0]) => Promise<void> | void), options?: RequestHandlerOptions) => {
  return http.post<PathParams, StepUpRequest>('*/api/v1/authentication/step-up', async (info: Parameters<HttpResponseResolver<PathParams, StepUpRequest>>[0]) => {await delay(250);
  if (typeof overrideResponse === 'function') {await overrideResponse(info); }

    return new HttpResponse(null,
      { status: 200
      })
  }, options)
}

export const getAuthenticationMainMenuGetMockHandler = (overrideResponse?: void | ((info: Parameters<HttpResponseResolver>[0]) => Promise<void> | void), options?: RequestHandlerOptions) => {
  return http.get('*/identity/Authentication/MainMenu', async (info: Parameters<HttpResponseResolver>[0]) => {await delay(250);
  if (typeof overrideResponse === 'function') {await overrideResponse(info); }

    return new HttpResponse(null,
      { status: 200
      })
  }, options)
}
export const getAuthenticationApiMock = () => [
  getAuthenticationCaptchaGetMockHandler(),
  getAuthenticationLoginPostMockHandler(),
  getAuthenticationLoginChangePasswordPostMockHandler(),
  getAuthenticationLoginOtpPostMockHandler(),
  getAuthenticationLoginOtpResendPostMockHandler(),
  getAuthenticationLogoutPostMockHandler(),
  getAuthenticationMyPasswordPostMockHandler(),
  getAuthenticationStepUpPostMockHandler(),
  getAuthenticationMainMenuGetMockHandler()
]
