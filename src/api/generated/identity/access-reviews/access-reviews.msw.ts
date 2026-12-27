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
  AccessReviewDecisionRequest,
  OpenAccessReviewRequest
} from '../omidBankBackOfficeIdentityEndpointsHostV1.schemas';



export const getAccessReviewsGetMockHandler = (overrideResponse?: void | ((info: Parameters<HttpResponseResolver>[0]) => Promise<void> | void), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/access-reviews', async (info: Parameters<HttpResponseResolver>[0]) => {await delay(250);
  if (typeof overrideResponse === 'function') {await overrideResponse(info); }

    return new HttpResponse(null,
      { status: 200
      })
  }, options)
}

export const getAccessReviewsPostMockHandler = (overrideResponse?: void | ((info: Parameters<HttpResponseResolver<PathParams, OpenAccessReviewRequest>>[0]) => Promise<void> | void), options?: RequestHandlerOptions) => {
  return http.post<PathParams, OpenAccessReviewRequest>('*/api/v1/access-reviews', async (info: Parameters<HttpResponseResolver<PathParams, OpenAccessReviewRequest>>[0]) => {await delay(250);
  if (typeof overrideResponse === 'function') {await overrideResponse(info); }

    return new HttpResponse(null,
      { status: 200
      })
  }, options)
}

export const getAccessReviewsByIdGetMockHandler = (overrideResponse?: void | ((info: Parameters<HttpResponseResolver<{ id: string }>>[0]) => Promise<void> | void), options?: RequestHandlerOptions) => {
  return http.get<{ id: string }>('*/api/v1/access-reviews/:id', async (info: Parameters<HttpResponseResolver<{ id: string }>>[0]) => {await delay(250);
  if (typeof overrideResponse === 'function') {await overrideResponse(info); }

    return new HttpResponse(null,
      { status: 200
      })
  }, options)
}

export const getAccessReviewsByIdConfirmPostMockHandler = (overrideResponse?: void | ((info: Parameters<HttpResponseResolver<{ id: string }, AccessReviewDecisionRequest>>[0]) => Promise<void> | void), options?: RequestHandlerOptions) => {
  return http.post<{ id: string }, AccessReviewDecisionRequest>('*/api/v1/access-reviews/:id/confirm', async (info: Parameters<HttpResponseResolver<{ id: string }, AccessReviewDecisionRequest>>[0]) => {await delay(250);
  if (typeof overrideResponse === 'function') {await overrideResponse(info); }

    return new HttpResponse(null,
      { status: 200
      })
  }, options)
}

export const getAccessReviewsByIdRevokePostMockHandler = (overrideResponse?: void | ((info: Parameters<HttpResponseResolver<{ id: string }, AccessReviewDecisionRequest>>[0]) => Promise<void> | void), options?: RequestHandlerOptions) => {
  return http.post<{ id: string }, AccessReviewDecisionRequest>('*/api/v1/access-reviews/:id/revoke', async (info: Parameters<HttpResponseResolver<{ id: string }, AccessReviewDecisionRequest>>[0]) => {await delay(250);
  if (typeof overrideResponse === 'function') {await overrideResponse(info); }

    return new HttpResponse(null,
      { status: 200
      })
  }, options)
}

export const getAccessReviewsByIdClosePostMockHandler = (overrideResponse?: void | ((info: Parameters<HttpResponseResolver<{ id: string }>>[0]) => Promise<void> | void), options?: RequestHandlerOptions) => {
  return http.post<{ id: string }>('*/api/v1/access-reviews/:id/close', async (info: Parameters<HttpResponseResolver<{ id: string }>>[0]) => {await delay(250);
  if (typeof overrideResponse === 'function') {await overrideResponse(info); }

    return new HttpResponse(null,
      { status: 200
      })
  }, options)
}
export const getAccessReviewsMock = () => [
  getAccessReviewsGetMockHandler(),
  getAccessReviewsPostMockHandler(),
  getAccessReviewsByIdGetMockHandler(),
  getAccessReviewsByIdConfirmPostMockHandler(),
  getAccessReviewsByIdRevokePostMockHandler(),
  getAccessReviewsByIdClosePostMockHandler()
]
