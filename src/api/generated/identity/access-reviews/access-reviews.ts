/**
 * تولید خودکار با Orval از روی OpenAPI — دستی ویرایش نشود (npm run api:generate)
 */
import {
  useMutation,
  useQuery
} from '@tanstack/react-query';
import type {
  DataTag,
  DefinedInitialDataOptions,
  DefinedUseQueryResult,
  MutationFunction,
  QueryClient,
  QueryFunction,
  QueryKey,
  UndefinedInitialDataOptions,
  UseMutationOptions,
  UseMutationResult,
  UseQueryOptions,
  UseQueryResult
} from '@tanstack/react-query';

import type {
  AccessReviewDecisionRequest,
  AccessReviewsGetParams,
  OpenAccessReviewRequest
} from '../omidBankBackOfficeIdentityEndpointsHostV1.schemas';

import { apiClient } from '../../../../services/http/apiClient';
import type { ErrorType , BodyType } from '../../../../services/http/apiClient';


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

export const accessReviewsGet = (
    params?: AccessReviewsGetParams,
 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/access-reviews`, method: 'GET',
        params, signal
    },
      options);
    }




export const getAccessReviewsGetQueryKey = (params?: AccessReviewsGetParams,) => {
    return [
    `/api/v1/access-reviews`, ...(params ? [params] : [])
    ] as const;
    }


export const getAccessReviewsGetQueryOptions = <TData = Awaited<ReturnType<typeof accessReviewsGet>>, TError = ErrorType<unknown>>(params?: AccessReviewsGetParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof accessReviewsGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getAccessReviewsGetQueryKey(params);



    const queryFn: QueryFunction<Awaited<ReturnType<typeof accessReviewsGet>>> = ({ signal }) => accessReviewsGet(params, requestOptions, signal);





   return  { queryKey, queryFn, ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof accessReviewsGet>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type AccessReviewsGetQueryResult = NonNullable<Awaited<ReturnType<typeof accessReviewsGet>>>
export type AccessReviewsGetQueryError = ErrorType<unknown>


export function useAccessReviewsGet<TData = Awaited<ReturnType<typeof accessReviewsGet>>, TError = ErrorType<unknown>>(
 params: undefined |  AccessReviewsGetParams, options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof accessReviewsGet>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof accessReviewsGet>>,
          TError,
          Awaited<ReturnType<typeof accessReviewsGet>>
        > , 'initialData'
      >, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useAccessReviewsGet<TData = Awaited<ReturnType<typeof accessReviewsGet>>, TError = ErrorType<unknown>>(
 params?: AccessReviewsGetParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof accessReviewsGet>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof accessReviewsGet>>,
          TError,
          Awaited<ReturnType<typeof accessReviewsGet>>
        > , 'initialData'
      >, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useAccessReviewsGet<TData = Awaited<ReturnType<typeof accessReviewsGet>>, TError = ErrorType<unknown>>(
 params?: AccessReviewsGetParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof accessReviewsGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useAccessReviewsGet<TData = Awaited<ReturnType<typeof accessReviewsGet>>, TError = ErrorType<unknown>>(
 params?: AccessReviewsGetParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof accessReviewsGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getAccessReviewsGetQueryOptions(params,options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return withQueryKey(query, queryOptions.queryKey);
}






export const accessReviewsPost = (
    openAccessReviewRequest: BodyType<OpenAccessReviewRequest>,
 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/access-reviews`, method: 'POST',
      headers: {'Content-Type': 'application/json-patch+json', },
      data: openAccessReviewRequest, signal
    },
      options);
    }




export const getAccessReviewsPostMutationKey = () => ['accessReviewsPost'] as const;

export const getAccessReviewsPostMutationOptions = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof accessReviewsPost>>, TError,AccessReviewsPostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
): UseMutationOptions<Awaited<ReturnType<typeof accessReviewsPost>>, TError,AccessReviewsPostMutationVariables, TContext> => {

const mutationKey = getAccessReviewsPostMutationKey();
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof accessReviewsPost>>, AccessReviewsPostMutationVariables> = (props) => {
          const {data} = props ?? {};

          return  accessReviewsPost(data,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type AccessReviewsPostMutationResult = NonNullable<Awaited<ReturnType<typeof accessReviewsPost>>>
    export type AccessReviewsPostMutationBody = BodyType<OpenAccessReviewRequest>
    export type AccessReviewsPostMutationError = ErrorType<unknown>
    export type AccessReviewsPostMutationVariables = {data: BodyType<OpenAccessReviewRequest>}

    export const useAccessReviewsPost = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof accessReviewsPost>>, TError,AccessReviewsPostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof accessReviewsPost>>,
        TError,
        AccessReviewsPostMutationVariables,
        TContext
      > => {
      return useMutation(getAccessReviewsPostMutationOptions(options), queryClient);
    }
    export const accessReviewsByIdGet = (
    id: string,
 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/access-reviews/${id}`, method: 'GET', signal
    },
      options);
    }




export const getAccessReviewsByIdGetQueryKey = (id: string,) => {
    return [
    `/api/v1/access-reviews/${id}`
    ] as const;
    }


export const getAccessReviewsByIdGetQueryOptions = <TData = Awaited<ReturnType<typeof accessReviewsByIdGet>>, TError = ErrorType<unknown>>(id: string, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof accessReviewsByIdGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getAccessReviewsByIdGetQueryKey(id);



    const queryFn: QueryFunction<Awaited<ReturnType<typeof accessReviewsByIdGet>>> = ({ signal }) => accessReviewsByIdGet(id, requestOptions, signal);





   return  { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof accessReviewsByIdGet>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type AccessReviewsByIdGetQueryResult = NonNullable<Awaited<ReturnType<typeof accessReviewsByIdGet>>>
export type AccessReviewsByIdGetQueryError = ErrorType<unknown>


export function useAccessReviewsByIdGet<TData = Awaited<ReturnType<typeof accessReviewsByIdGet>>, TError = ErrorType<unknown>>(
 id: string, options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof accessReviewsByIdGet>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof accessReviewsByIdGet>>,
          TError,
          Awaited<ReturnType<typeof accessReviewsByIdGet>>
        > , 'initialData'
      >, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useAccessReviewsByIdGet<TData = Awaited<ReturnType<typeof accessReviewsByIdGet>>, TError = ErrorType<unknown>>(
 id: string, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof accessReviewsByIdGet>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof accessReviewsByIdGet>>,
          TError,
          Awaited<ReturnType<typeof accessReviewsByIdGet>>
        > , 'initialData'
      >, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useAccessReviewsByIdGet<TData = Awaited<ReturnType<typeof accessReviewsByIdGet>>, TError = ErrorType<unknown>>(
 id: string, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof accessReviewsByIdGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useAccessReviewsByIdGet<TData = Awaited<ReturnType<typeof accessReviewsByIdGet>>, TError = ErrorType<unknown>>(
 id: string, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof accessReviewsByIdGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getAccessReviewsByIdGetQueryOptions(id,options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return withQueryKey(query, queryOptions.queryKey);
}






export const accessReviewsByIdConfirmPost = (
    id: string,
    accessReviewDecisionRequest: BodyType<AccessReviewDecisionRequest>,
 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/access-reviews/${id}/confirm`, method: 'POST',
      headers: {'Content-Type': 'application/json-patch+json', },
      data: accessReviewDecisionRequest, signal
    },
      options);
    }




export const getAccessReviewsByIdConfirmPostMutationKey = () => ['accessReviewsByIdConfirmPost'] as const;

export const getAccessReviewsByIdConfirmPostMutationOptions = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof accessReviewsByIdConfirmPost>>, TError,AccessReviewsByIdConfirmPostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
): UseMutationOptions<Awaited<ReturnType<typeof accessReviewsByIdConfirmPost>>, TError,AccessReviewsByIdConfirmPostMutationVariables, TContext> => {

const mutationKey = getAccessReviewsByIdConfirmPostMutationKey();
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof accessReviewsByIdConfirmPost>>, AccessReviewsByIdConfirmPostMutationVariables> = (props) => {
          const {id,data} = props ?? {};

          return  accessReviewsByIdConfirmPost(id,data,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type AccessReviewsByIdConfirmPostMutationResult = NonNullable<Awaited<ReturnType<typeof accessReviewsByIdConfirmPost>>>
    export type AccessReviewsByIdConfirmPostMutationBody = BodyType<AccessReviewDecisionRequest>
    export type AccessReviewsByIdConfirmPostMutationError = ErrorType<unknown>
    export type AccessReviewsByIdConfirmPostMutationVariables = {id: string;data: BodyType<AccessReviewDecisionRequest>}

    export const useAccessReviewsByIdConfirmPost = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof accessReviewsByIdConfirmPost>>, TError,AccessReviewsByIdConfirmPostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof accessReviewsByIdConfirmPost>>,
        TError,
        AccessReviewsByIdConfirmPostMutationVariables,
        TContext
      > => {
      return useMutation(getAccessReviewsByIdConfirmPostMutationOptions(options), queryClient);
    }
    export const accessReviewsByIdRevokePost = (
    id: string,
    accessReviewDecisionRequest: BodyType<AccessReviewDecisionRequest>,
 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/access-reviews/${id}/revoke`, method: 'POST',
      headers: {'Content-Type': 'application/json-patch+json', },
      data: accessReviewDecisionRequest, signal
    },
      options);
    }




export const getAccessReviewsByIdRevokePostMutationKey = () => ['accessReviewsByIdRevokePost'] as const;

export const getAccessReviewsByIdRevokePostMutationOptions = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof accessReviewsByIdRevokePost>>, TError,AccessReviewsByIdRevokePostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
): UseMutationOptions<Awaited<ReturnType<typeof accessReviewsByIdRevokePost>>, TError,AccessReviewsByIdRevokePostMutationVariables, TContext> => {

const mutationKey = getAccessReviewsByIdRevokePostMutationKey();
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof accessReviewsByIdRevokePost>>, AccessReviewsByIdRevokePostMutationVariables> = (props) => {
          const {id,data} = props ?? {};

          return  accessReviewsByIdRevokePost(id,data,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type AccessReviewsByIdRevokePostMutationResult = NonNullable<Awaited<ReturnType<typeof accessReviewsByIdRevokePost>>>
    export type AccessReviewsByIdRevokePostMutationBody = BodyType<AccessReviewDecisionRequest>
    export type AccessReviewsByIdRevokePostMutationError = ErrorType<unknown>
    export type AccessReviewsByIdRevokePostMutationVariables = {id: string;data: BodyType<AccessReviewDecisionRequest>}

    export const useAccessReviewsByIdRevokePost = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof accessReviewsByIdRevokePost>>, TError,AccessReviewsByIdRevokePostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof accessReviewsByIdRevokePost>>,
        TError,
        AccessReviewsByIdRevokePostMutationVariables,
        TContext
      > => {
      return useMutation(getAccessReviewsByIdRevokePostMutationOptions(options), queryClient);
    }
    export const accessReviewsByIdClosePost = (
    id: string,
 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/access-reviews/${id}/close`, method: 'POST', signal
    },
      options);
    }




export const getAccessReviewsByIdClosePostMutationKey = () => ['accessReviewsByIdClosePost'] as const;

export const getAccessReviewsByIdClosePostMutationOptions = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof accessReviewsByIdClosePost>>, TError,AccessReviewsByIdClosePostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
): UseMutationOptions<Awaited<ReturnType<typeof accessReviewsByIdClosePost>>, TError,AccessReviewsByIdClosePostMutationVariables, TContext> => {

const mutationKey = getAccessReviewsByIdClosePostMutationKey();
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof accessReviewsByIdClosePost>>, AccessReviewsByIdClosePostMutationVariables> = (props) => {
          const {id} = props ?? {};

          return  accessReviewsByIdClosePost(id,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type AccessReviewsByIdClosePostMutationResult = NonNullable<Awaited<ReturnType<typeof accessReviewsByIdClosePost>>>

    export type AccessReviewsByIdClosePostMutationError = ErrorType<unknown>
    export type AccessReviewsByIdClosePostMutationVariables = {id: string}

    export const useAccessReviewsByIdClosePost = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof accessReviewsByIdClosePost>>, TError,AccessReviewsByIdClosePostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof accessReviewsByIdClosePost>>,
        TError,
        AccessReviewsByIdClosePostMutationVariables,
        TContext
      > => {
      return useMutation(getAccessReviewsByIdClosePostMutationOptions(options), queryClient);
    }
