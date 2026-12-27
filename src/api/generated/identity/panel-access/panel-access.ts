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

export const panelAccessMeGet = (

 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/panel-access/me`, method: 'GET', signal
    },
      options);
    }




export const getPanelAccessMeGetQueryKey = () => {
    return [
    `/api/v1/panel-access/me`
    ] as const;
    }


export const getPanelAccessMeGetQueryOptions = <TData = Awaited<ReturnType<typeof panelAccessMeGet>>, TError = ErrorType<unknown>>( options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof panelAccessMeGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getPanelAccessMeGetQueryKey();



    const queryFn: QueryFunction<Awaited<ReturnType<typeof panelAccessMeGet>>> = ({ signal }) => panelAccessMeGet(requestOptions, signal);





   return  { queryKey, queryFn, ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof panelAccessMeGet>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type PanelAccessMeGetQueryResult = NonNullable<Awaited<ReturnType<typeof panelAccessMeGet>>>
export type PanelAccessMeGetQueryError = ErrorType<unknown>


export function usePanelAccessMeGet<TData = Awaited<ReturnType<typeof panelAccessMeGet>>, TError = ErrorType<unknown>>(
  options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof panelAccessMeGet>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof panelAccessMeGet>>,
          TError,
          Awaited<ReturnType<typeof panelAccessMeGet>>
        > , 'initialData'
      >, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function usePanelAccessMeGet<TData = Awaited<ReturnType<typeof panelAccessMeGet>>, TError = ErrorType<unknown>>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof panelAccessMeGet>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof panelAccessMeGet>>,
          TError,
          Awaited<ReturnType<typeof panelAccessMeGet>>
        > , 'initialData'
      >, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function usePanelAccessMeGet<TData = Awaited<ReturnType<typeof panelAccessMeGet>>, TError = ErrorType<unknown>>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof panelAccessMeGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function usePanelAccessMeGet<TData = Awaited<ReturnType<typeof panelAccessMeGet>>, TError = ErrorType<unknown>>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof panelAccessMeGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getPanelAccessMeGetQueryOptions(options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return withQueryKey(query, queryOptions.queryKey);
}






export const panelAccessMainMenuGet = (

 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/panel-access/main-menu`, method: 'GET', signal
    },
      options);
    }




export const getPanelAccessMainMenuGetQueryKey = () => {
    return [
    `/api/v1/panel-access/main-menu`
    ] as const;
    }


export const getPanelAccessMainMenuGetQueryOptions = <TData = Awaited<ReturnType<typeof panelAccessMainMenuGet>>, TError = ErrorType<unknown>>( options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof panelAccessMainMenuGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getPanelAccessMainMenuGetQueryKey();



    const queryFn: QueryFunction<Awaited<ReturnType<typeof panelAccessMainMenuGet>>> = ({ signal }) => panelAccessMainMenuGet(requestOptions, signal);





   return  { queryKey, queryFn, ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof panelAccessMainMenuGet>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type PanelAccessMainMenuGetQueryResult = NonNullable<Awaited<ReturnType<typeof panelAccessMainMenuGet>>>
export type PanelAccessMainMenuGetQueryError = ErrorType<unknown>


export function usePanelAccessMainMenuGet<TData = Awaited<ReturnType<typeof panelAccessMainMenuGet>>, TError = ErrorType<unknown>>(
  options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof panelAccessMainMenuGet>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof panelAccessMainMenuGet>>,
          TError,
          Awaited<ReturnType<typeof panelAccessMainMenuGet>>
        > , 'initialData'
      >, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function usePanelAccessMainMenuGet<TData = Awaited<ReturnType<typeof panelAccessMainMenuGet>>, TError = ErrorType<unknown>>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof panelAccessMainMenuGet>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof panelAccessMainMenuGet>>,
          TError,
          Awaited<ReturnType<typeof panelAccessMainMenuGet>>
        > , 'initialData'
      >, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function usePanelAccessMainMenuGet<TData = Awaited<ReturnType<typeof panelAccessMainMenuGet>>, TError = ErrorType<unknown>>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof panelAccessMainMenuGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function usePanelAccessMainMenuGet<TData = Awaited<ReturnType<typeof panelAccessMainMenuGet>>, TError = ErrorType<unknown>>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof panelAccessMainMenuGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getPanelAccessMainMenuGetQueryOptions(options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return withQueryKey(query, queryOptions.queryKey);
}






