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
  CreateApplicationRequest,
  UpdateApplicationRequest
} from '../omidBankBackOfficeIdentityEndpointsHostV1.schemas';



export const getApplicationsGetMockHandler = (overrideResponse?: void | ((info: Parameters<HttpResponseResolver>[0]) => Promise<void> | void), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/applications', async (info: Parameters<HttpResponseResolver>[0]) => {await delay(250);
  if (typeof overrideResponse === 'function') {await overrideResponse(info); }

    return new HttpResponse(null,
      { status: 200
      })
  }, options)
}

export const getApplicationsPostMockHandler = (overrideResponse?: void | ((info: Parameters<HttpResponseResolver<PathParams, CreateApplicationRequest>>[0]) => Promise<void> | void), options?: RequestHandlerOptions) => {
  return http.post<PathParams, CreateApplicationRequest>('*/api/v1/applications', async (info: Parameters<HttpResponseResolver<PathParams, CreateApplicationRequest>>[0]) => {await delay(250);
  if (typeof overrideResponse === 'function') {await overrideResponse(info); }

    return new HttpResponse(null,
      { status: 200
      })
  }, options)
}

export const getApplicationsByIdGetMockHandler = (overrideResponse?: void | ((info: Parameters<HttpResponseResolver<{ id: string }>>[0]) => Promise<void> | void), options?: RequestHandlerOptions) => {
  return http.get<{ id: string }>('*/api/v1/applications/:id', async (info: Parameters<HttpResponseResolver<{ id: string }>>[0]) => {await delay(250);
  if (typeof overrideResponse === 'function') {await overrideResponse(info); }

    return new HttpResponse(null,
      { status: 200
      })
  }, options)
}

export const getApplicationsByIdPutMockHandler = (overrideResponse?: void | ((info: Parameters<HttpResponseResolver<{ id: string }, UpdateApplicationRequest>>[0]) => Promise<void> | void), options?: RequestHandlerOptions) => {
  return http.put<{ id: string }, UpdateApplicationRequest>('*/api/v1/applications/:id', async (info: Parameters<HttpResponseResolver<{ id: string }, UpdateApplicationRequest>>[0]) => {await delay(250);
  if (typeof overrideResponse === 'function') {await overrideResponse(info); }

    return new HttpResponse(null,
      { status: 200
      })
  }, options)
}

export const getApplicationsByIdActivatePostMockHandler = (overrideResponse?: void | ((info: Parameters<HttpResponseResolver<{ id: string }>>[0]) => Promise<void> | void), options?: RequestHandlerOptions) => {
  return http.post<{ id: string }>('*/api/v1/applications/:id/activate', async (info: Parameters<HttpResponseResolver<{ id: string }>>[0]) => {await delay(250);
  if (typeof overrideResponse === 'function') {await overrideResponse(info); }

    return new HttpResponse(null,
      { status: 200
      })
  }, options)
}

export const getApplicationsByIdDeactivatePostMockHandler = (overrideResponse?: void | ((info: Parameters<HttpResponseResolver<{ id: string }>>[0]) => Promise<void> | void), options?: RequestHandlerOptions) => {
  return http.post<{ id: string }>('*/api/v1/applications/:id/deactivate', async (info: Parameters<HttpResponseResolver<{ id: string }>>[0]) => {await delay(250);
  if (typeof overrideResponse === 'function') {await overrideResponse(info); }

    return new HttpResponse(null,
      { status: 200
      })
  }, options)
}
export const getApplicationsMock = () => [
  getApplicationsGetMockHandler(),
  getApplicationsPostMockHandler(),
  getApplicationsByIdGetMockHandler(),
  getApplicationsByIdPutMockHandler(),
  getApplicationsByIdActivatePostMockHandler(),
  getApplicationsByIdDeactivatePostMockHandler()
]
