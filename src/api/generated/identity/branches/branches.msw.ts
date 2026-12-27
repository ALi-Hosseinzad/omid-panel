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
  CreateBranchRequest,
  UpdateBranchRequest
} from '../omidBankBackOfficeIdentityEndpointsHostV1.schemas';



export const getBranchesGetMockHandler = (overrideResponse?: void | ((info: Parameters<HttpResponseResolver>[0]) => Promise<void> | void), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/branches', async (info: Parameters<HttpResponseResolver>[0]) => {await delay(250);
  if (typeof overrideResponse === 'function') {await overrideResponse(info); }

    return new HttpResponse(null,
      { status: 200
      })
  }, options)
}

export const getBranchesPostMockHandler = (overrideResponse?: void | ((info: Parameters<HttpResponseResolver<PathParams, CreateBranchRequest>>[0]) => Promise<void> | void), options?: RequestHandlerOptions) => {
  return http.post<PathParams, CreateBranchRequest>('*/api/v1/branches', async (info: Parameters<HttpResponseResolver<PathParams, CreateBranchRequest>>[0]) => {await delay(250);
  if (typeof overrideResponse === 'function') {await overrideResponse(info); }

    return new HttpResponse(null,
      { status: 200
      })
  }, options)
}

export const getBranchesByIdGetMockHandler = (overrideResponse?: void | ((info: Parameters<HttpResponseResolver<{ id: string }>>[0]) => Promise<void> | void), options?: RequestHandlerOptions) => {
  return http.get<{ id: string }>('*/api/v1/branches/:id', async (info: Parameters<HttpResponseResolver<{ id: string }>>[0]) => {await delay(250);
  if (typeof overrideResponse === 'function') {await overrideResponse(info); }

    return new HttpResponse(null,
      { status: 200
      })
  }, options)
}

export const getBranchesByIdPutMockHandler = (overrideResponse?: void | ((info: Parameters<HttpResponseResolver<{ id: string }, UpdateBranchRequest>>[0]) => Promise<void> | void), options?: RequestHandlerOptions) => {
  return http.put<{ id: string }, UpdateBranchRequest>('*/api/v1/branches/:id', async (info: Parameters<HttpResponseResolver<{ id: string }, UpdateBranchRequest>>[0]) => {await delay(250);
  if (typeof overrideResponse === 'function') {await overrideResponse(info); }

    return new HttpResponse(null,
      { status: 200
      })
  }, options)
}

export const getBranchesByIdActivatePostMockHandler = (overrideResponse?: void | ((info: Parameters<HttpResponseResolver<{ id: string }>>[0]) => Promise<void> | void), options?: RequestHandlerOptions) => {
  return http.post<{ id: string }>('*/api/v1/branches/:id/activate', async (info: Parameters<HttpResponseResolver<{ id: string }>>[0]) => {await delay(250);
  if (typeof overrideResponse === 'function') {await overrideResponse(info); }

    return new HttpResponse(null,
      { status: 200
      })
  }, options)
}

export const getBranchesByIdDeactivatePostMockHandler = (overrideResponse?: void | ((info: Parameters<HttpResponseResolver<{ id: string }>>[0]) => Promise<void> | void), options?: RequestHandlerOptions) => {
  return http.post<{ id: string }>('*/api/v1/branches/:id/deactivate', async (info: Parameters<HttpResponseResolver<{ id: string }>>[0]) => {await delay(250);
  if (typeof overrideResponse === 'function') {await overrideResponse(info); }

    return new HttpResponse(null,
      { status: 200
      })
  }, options)
}
export const getBranchesMock = () => [
  getBranchesGetMockHandler(),
  getBranchesPostMockHandler(),
  getBranchesByIdGetMockHandler(),
  getBranchesByIdPutMockHandler(),
  getBranchesByIdActivatePostMockHandler(),
  getBranchesByIdDeactivatePostMockHandler()
]
