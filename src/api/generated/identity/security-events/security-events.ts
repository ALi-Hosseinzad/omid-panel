/**
 * تولید خودکار با Orval از روی OpenAPI — دستی ویرایش نشود (npm run api:generate)
 */
import {
  useQuery
} from '@tanstack/react-query';
import type {
  DataTag,
  DefinedInitialDataOptions,
  DefinedUseQueryResult,
  QueryClient,
  QueryFunction,
  QueryKey,
  UndefinedInitialDataOptions,
  UseQueryOptions,
  UseQueryResult
} from '@tanstack/react-query';

import type {
  SecurityEventsGetParams
} from '../omidBankBackOfficeIdentityEndpointsHostV1.schemas';

import { apiClient } from '../../../../services/http/apiClient';
import type { ErrorType } from '../../../../services/http/apiClient';


type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];



const withQueryKey = <T extends object, K>(query: T, queryKey: K): T & { queryKey: K } => {
  const result = { queryKey } as T & { queryKey: K };
  for (const key of Object.keys(query)) {
    // The explicit queryKey always wins, matching the previous
    // `{ ...query, queryKey }` spread where it was set last.
    if (key === 'queryKey') continue;
    Object.defineProperty(result, key, {
      enumerable: true,
      configurable: true,
      get: () => (query as Record<string, unknown>)[key],
    });
  }
  return result;
};

export const securityEventsGet = (
    params?: SecurityEventsGetParams,
 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/security-events`, method: 'GET',
        params, signal
    },
      options);
    }




export const getSecurityEventsGetQueryKey = (params?: SecurityEventsGetParams,) => {
    return [
    `/api/v1/security-events`, ...(params ? [params] : [])
    ] as const;
    }


export const getSecurityEventsGetQueryOptions = <TData = Awaited<ReturnType<typeof securityEventsGet>>, TError = ErrorType<unknown>>(params?: SecurityEventsGetParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof securityEventsGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getSecurityEventsGetQueryKey(params);



    const queryFn: QueryFunction<Awaited<ReturnType<typeof securityEventsGet>>> = ({ signal }) => securityEventsGet(params, requestOptions, signal);





   return  { queryKey, queryFn, ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof securityEventsGet>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type SecurityEventsGetQueryResult = NonNullable<Awaited<ReturnType<typeof securityEventsGet>>>
export type SecurityEventsGetQueryError = ErrorType<unknown>


export function useSecurityEventsGet<TData = Awaited<ReturnType<typeof securityEventsGet>>, TError = ErrorType<unknown>>(
 params: undefined |  SecurityEventsGetParams, options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof securityEventsGet>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof securityEventsGet>>,
          TError,
          Awaited<ReturnType<typeof securityEventsGet>>
        > , 'initialData'
      >, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useSecurityEventsGet<TData = Awaited<ReturnType<typeof securityEventsGet>>, TError = ErrorType<unknown>>(
 params?: SecurityEventsGetParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof securityEventsGet>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof securityEventsGet>>,
          TError,
          Awaited<ReturnType<typeof securityEventsGet>>
        > , 'initialData'
      >, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useSecurityEventsGet<TData = Awaited<ReturnType<typeof securityEventsGet>>, TError = ErrorType<unknown>>(
 params?: SecurityEventsGetParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof securityEventsGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useSecurityEventsGet<TData = Awaited<ReturnType<typeof securityEventsGet>>, TError = ErrorType<unknown>>(
 params?: SecurityEventsGetParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof securityEventsGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getSecurityEventsGetQueryOptions(params,options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return withQueryKey(query, queryOptions.queryKey);
}






