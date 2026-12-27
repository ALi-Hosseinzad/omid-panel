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
  CreateRoleRequest,
  UpdateRoleRequest
} from '../omidBankBackOfficeIdentityEndpointsHostV1.schemas';



export const getRolesGetMockHandler = (overrideResponse?: void | ((info: Parameters<HttpResponseResolver>[0]) => Promise<void> | void), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/roles', async (info: Parameters<HttpResponseResolver>[0]) => {await delay(250);
  if (typeof overrideResponse === 'function') {await overrideResponse(info); }

    return new HttpResponse(null,
      { status: 200
      })
  }, options)
}

export const getRolesPostMockHandler = (overrideResponse?: void | ((info: Parameters<HttpResponseResolver<PathParams, CreateRoleRequest>>[0]) => Promise<void> | void), options?: RequestHandlerOptions) => {
  return http.post<PathParams, CreateRoleRequest>('*/api/v1/roles', async (info: Parameters<HttpResponseResolver<PathParams, CreateRoleRequest>>[0]) => {await delay(250);
  if (typeof overrideResponse === 'function') {await overrideResponse(info); }

    return new HttpResponse(null,
      { status: 200
      })
  }, options)
}

export const getRolesAccessMatrixGetMockHandler = (overrideResponse?: void | ((info: Parameters<HttpResponseResolver>[0]) => Promise<void> | void), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/roles/access-matrix', async (info: Parameters<HttpResponseResolver>[0]) => {await delay(250);
  if (typeof overrideResponse === 'function') {await overrideResponse(info); }

    return new HttpResponse(null,
      { status: 200
      })
  }, options)
}

export const getRolesByIdGetMockHandler = (overrideResponse?: void | ((info: Parameters<HttpResponseResolver<{ id: string }>>[0]) => Promise<void> | void), options?: RequestHandlerOptions) => {
  return http.get<{ id: string }>('*/api/v1/roles/:id', async (info: Parameters<HttpResponseResolver<{ id: string }>>[0]) => {await delay(250);
  if (typeof overrideResponse === 'function') {await overrideResponse(info); }

    return new HttpResponse(null,
      { status: 200
      })
  }, options)
}

export const getRolesByIdPutMockHandler = (overrideResponse?: void | ((info: Parameters<HttpResponseResolver<{ id: string }, UpdateRoleRequest>>[0]) => Promise<void> | void), options?: RequestHandlerOptions) => {
  return http.put<{ id: string }, UpdateRoleRequest>('*/api/v1/roles/:id', async (info: Parameters<HttpResponseResolver<{ id: string }, UpdateRoleRequest>>[0]) => {await delay(250);
  if (typeof overrideResponse === 'function') {await overrideResponse(info); }

    return new HttpResponse(null,
      { status: 200
      })
  }, options)
}

export const getRolesByIdActivatePostMockHandler = (overrideResponse?: void | ((info: Parameters<HttpResponseResolver<{ id: string }>>[0]) => Promise<void> | void), options?: RequestHandlerOptions) => {
  return http.post<{ id: string }>('*/api/v1/roles/:id/activate', async (info: Parameters<HttpResponseResolver<{ id: string }>>[0]) => {await delay(250);
  if (typeof overrideResponse === 'function') {await overrideResponse(info); }

    return new HttpResponse(null,
      { status: 200
      })
  }, options)
}

export const getRolesByIdDeactivatePostMockHandler = (overrideResponse?: void | ((info: Parameters<HttpResponseResolver<{ id: string }>>[0]) => Promise<void> | void), options?: RequestHandlerOptions) => {
  return http.post<{ id: string }>('*/api/v1/roles/:id/deactivate', async (info: Parameters<HttpResponseResolver<{ id: string }>>[0]) => {await delay(250);
  if (typeof overrideResponse === 'function') {await overrideResponse(info); }

    return new HttpResponse(null,
      { status: 200
      })
  }, options)
}
export const getRolesMock = () => [
  getRolesGetMockHandler(),
  getRolesPostMockHandler(),
  getRolesAccessMatrixGetMockHandler(),
  getRolesByIdGetMockHandler(),
  getRolesByIdPutMockHandler(),
  getRolesByIdActivatePostMockHandler(),
  getRolesByIdDeactivatePostMockHandler()
]
