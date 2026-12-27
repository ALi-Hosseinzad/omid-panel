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
  ChangePanelUserRolesRequest,
  CreatePanelUserRequest,
  ResetPanelUserPasswordRequest,
  UpdatePanelUserRequest
} from '../omidBankBackOfficeIdentityEndpointsHostV1.schemas';



export const getPanelUsersGetMockHandler = (overrideResponse?: void | ((info: Parameters<HttpResponseResolver>[0]) => Promise<void> | void), options?: RequestHandlerOptions) => {
  return http.get('*/api/v1/panel-users', async (info: Parameters<HttpResponseResolver>[0]) => {await delay(250);
  if (typeof overrideResponse === 'function') {await overrideResponse(info); }

    return new HttpResponse(null,
      { status: 200
      })
  }, options)
}

export const getPanelUsersPostMockHandler = (overrideResponse?: void | ((info: Parameters<HttpResponseResolver<PathParams, CreatePanelUserRequest>>[0]) => Promise<void> | void), options?: RequestHandlerOptions) => {
  return http.post<PathParams, CreatePanelUserRequest>('*/api/v1/panel-users', async (info: Parameters<HttpResponseResolver<PathParams, CreatePanelUserRequest>>[0]) => {await delay(250);
  if (typeof overrideResponse === 'function') {await overrideResponse(info); }

    return new HttpResponse(null,
      { status: 200
      })
  }, options)
}

export const getPanelUsersByIdGetMockHandler = (overrideResponse?: void | ((info: Parameters<HttpResponseResolver<{ id: string }>>[0]) => Promise<void> | void), options?: RequestHandlerOptions) => {
  return http.get<{ id: string }>('*/api/v1/panel-users/:id', async (info: Parameters<HttpResponseResolver<{ id: string }>>[0]) => {await delay(250);
  if (typeof overrideResponse === 'function') {await overrideResponse(info); }

    return new HttpResponse(null,
      { status: 200
      })
  }, options)
}

export const getPanelUsersByIdPutMockHandler = (overrideResponse?: void | ((info: Parameters<HttpResponseResolver<{ id: string }, UpdatePanelUserRequest>>[0]) => Promise<void> | void), options?: RequestHandlerOptions) => {
  return http.put<{ id: string }, UpdatePanelUserRequest>('*/api/v1/panel-users/:id', async (info: Parameters<HttpResponseResolver<{ id: string }, UpdatePanelUserRequest>>[0]) => {await delay(250);
  if (typeof overrideResponse === 'function') {await overrideResponse(info); }

    return new HttpResponse(null,
      { status: 200
      })
  }, options)
}

export const getPanelUsersByIdRolesPutMockHandler = (overrideResponse?: void | ((info: Parameters<HttpResponseResolver<{ id: string }, ChangePanelUserRolesRequest>>[0]) => Promise<void> | void), options?: RequestHandlerOptions) => {
  return http.put<{ id: string }, ChangePanelUserRolesRequest>('*/api/v1/panel-users/:id/roles', async (info: Parameters<HttpResponseResolver<{ id: string }, ChangePanelUserRolesRequest>>[0]) => {await delay(250);
  if (typeof overrideResponse === 'function') {await overrideResponse(info); }

    return new HttpResponse(null,
      { status: 200
      })
  }, options)
}

export const getPanelUsersByIdActivatePostMockHandler = (overrideResponse?: void | ((info: Parameters<HttpResponseResolver<{ id: string }>>[0]) => Promise<void> | void), options?: RequestHandlerOptions) => {
  return http.post<{ id: string }>('*/api/v1/panel-users/:id/activate', async (info: Parameters<HttpResponseResolver<{ id: string }>>[0]) => {await delay(250);
  if (typeof overrideResponse === 'function') {await overrideResponse(info); }

    return new HttpResponse(null,
      { status: 200
      })
  }, options)
}

export const getPanelUsersByIdDeactivatePostMockHandler = (overrideResponse?: void | ((info: Parameters<HttpResponseResolver<{ id: string }>>[0]) => Promise<void> | void), options?: RequestHandlerOptions) => {
  return http.post<{ id: string }>('*/api/v1/panel-users/:id/deactivate', async (info: Parameters<HttpResponseResolver<{ id: string }>>[0]) => {await delay(250);
  if (typeof overrideResponse === 'function') {await overrideResponse(info); }

    return new HttpResponse(null,
      { status: 200
      })
  }, options)
}

export const getPanelUsersByIdResetPasswordPostMockHandler = (overrideResponse?: void | ((info: Parameters<HttpResponseResolver<{ id: string }, ResetPanelUserPasswordRequest>>[0]) => Promise<void> | void), options?: RequestHandlerOptions) => {
  return http.post<{ id: string }, ResetPanelUserPasswordRequest>('*/api/v1/panel-users/:id/reset-password', async (info: Parameters<HttpResponseResolver<{ id: string }, ResetPanelUserPasswordRequest>>[0]) => {await delay(250);
  if (typeof overrideResponse === 'function') {await overrideResponse(info); }

    return new HttpResponse(null,
      { status: 200
      })
  }, options)
}

export const getPanelUsersByIdRevokeSessionsPostMockHandler = (overrideResponse?: void | ((info: Parameters<HttpResponseResolver<{ id: string }>>[0]) => Promise<void> | void), options?: RequestHandlerOptions) => {
  return http.post<{ id: string }>('*/api/v1/panel-users/:id/revoke-sessions', async (info: Parameters<HttpResponseResolver<{ id: string }>>[0]) => {await delay(250);
  if (typeof overrideResponse === 'function') {await overrideResponse(info); }

    return new HttpResponse(null,
      { status: 200
      })
  }, options)
}
export const getPanelUsersMock = () => [
  getPanelUsersGetMockHandler(),
  getPanelUsersPostMockHandler(),
  getPanelUsersByIdGetMockHandler(),
  getPanelUsersByIdPutMockHandler(),
  getPanelUsersByIdRolesPutMockHandler(),
  getPanelUsersByIdActivatePostMockHandler(),
  getPanelUsersByIdDeactivatePostMockHandler(),
  getPanelUsersByIdResetPasswordPostMockHandler(),
  getPanelUsersByIdRevokeSessionsPostMockHandler()
]
