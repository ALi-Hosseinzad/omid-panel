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
  RequestHandlerOptions
} from 'msw';



export const getAuthenticationMainMenuGetMockHandler = (overrideResponse?: void | ((info: Parameters<HttpResponseResolver>[0]) => Promise<void> | void), options?: RequestHandlerOptions) => {
  return http.get('*/identity/Authentication/MainMenu', async (info: Parameters<HttpResponseResolver>[0]) => {await delay(250);
  if (typeof overrideResponse === 'function') {await overrideResponse(info); }

    return new HttpResponse(null,
      { status: 200
      })
  }, options)
}
export const getAuthenticationApiMock = () => [
  getAuthenticationMainMenuGetMockHandler()
]
