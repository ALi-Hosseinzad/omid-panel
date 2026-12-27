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
  BranchesGetParams,
  CreateBranchRequest,
  UpdateBranchRequest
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

export const branchesGet = (
    params?: BranchesGetParams,
 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/branches`, method: 'GET',
        params, signal
    },
      options);
    }




export const getBranchesGetQueryKey = (params?: BranchesGetParams,) => {
    return [
    `/api/v1/branches`, ...(params ? [params] : [])
    ] as const;
    }


export const getBranchesGetQueryOptions = <TData = Awaited<ReturnType<typeof branchesGet>>, TError = ErrorType<unknown>>(params?: BranchesGetParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof branchesGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getBranchesGetQueryKey(params);



    const queryFn: QueryFunction<Awaited<ReturnType<typeof branchesGet>>> = ({ signal }) => branchesGet(params, requestOptions, signal);





   return  { queryKey, queryFn, ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof branchesGet>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type BranchesGetQueryResult = NonNullable<Awaited<ReturnType<typeof branchesGet>>>
export type BranchesGetQueryError = ErrorType<unknown>


export function useBranchesGet<TData = Awaited<ReturnType<typeof branchesGet>>, TError = ErrorType<unknown>>(
 params: undefined |  BranchesGetParams, options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof branchesGet>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof branchesGet>>,
          TError,
          Awaited<ReturnType<typeof branchesGet>>
        > , 'initialData'
      >, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useBranchesGet<TData = Awaited<ReturnType<typeof branchesGet>>, TError = ErrorType<unknown>>(
 params?: BranchesGetParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof branchesGet>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof branchesGet>>,
          TError,
          Awaited<ReturnType<typeof branchesGet>>
        > , 'initialData'
      >, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useBranchesGet<TData = Awaited<ReturnType<typeof branchesGet>>, TError = ErrorType<unknown>>(
 params?: BranchesGetParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof branchesGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useBranchesGet<TData = Awaited<ReturnType<typeof branchesGet>>, TError = ErrorType<unknown>>(
 params?: BranchesGetParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof branchesGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getBranchesGetQueryOptions(params,options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return withQueryKey(query, queryOptions.queryKey);
}






export const branchesPost = (
    createBranchRequest: BodyType<CreateBranchRequest>,
 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/branches`, method: 'POST',
      headers: {'Content-Type': 'application/json-patch+json', },
      data: createBranchRequest, signal
    },
      options);
    }




export const getBranchesPostMutationKey = () => ['branchesPost'] as const;

export const getBranchesPostMutationOptions = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof branchesPost>>, TError,BranchesPostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
): UseMutationOptions<Awaited<ReturnType<typeof branchesPost>>, TError,BranchesPostMutationVariables, TContext> => {

const mutationKey = getBranchesPostMutationKey();
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof branchesPost>>, BranchesPostMutationVariables> = (props) => {
          const {data} = props ?? {};

          return  branchesPost(data,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type BranchesPostMutationResult = NonNullable<Awaited<ReturnType<typeof branchesPost>>>
    export type BranchesPostMutationBody = BodyType<CreateBranchRequest>
    export type BranchesPostMutationError = ErrorType<unknown>
    export type BranchesPostMutationVariables = {data: BodyType<CreateBranchRequest>}

    export const useBranchesPost = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof branchesPost>>, TError,BranchesPostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof branchesPost>>,
        TError,
        BranchesPostMutationVariables,
        TContext
      > => {
      return useMutation(getBranchesPostMutationOptions(options), queryClient);
    }
    export const branchesByIdGet = (
    id: string,
 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/branches/${id}`, method: 'GET', signal
    },
      options);
    }




export const getBranchesByIdGetQueryKey = (id: string,) => {
    return [
    `/api/v1/branches/${id}`
    ] as const;
    }


export const getBranchesByIdGetQueryOptions = <TData = Awaited<ReturnType<typeof branchesByIdGet>>, TError = ErrorType<unknown>>(id: string, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof branchesByIdGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getBranchesByIdGetQueryKey(id);



    const queryFn: QueryFunction<Awaited<ReturnType<typeof branchesByIdGet>>> = ({ signal }) => branchesByIdGet(id, requestOptions, signal);





   return  { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof branchesByIdGet>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type BranchesByIdGetQueryResult = NonNullable<Awaited<ReturnType<typeof branchesByIdGet>>>
export type BranchesByIdGetQueryError = ErrorType<unknown>


export function useBranchesByIdGet<TData = Awaited<ReturnType<typeof branchesByIdGet>>, TError = ErrorType<unknown>>(
 id: string, options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof branchesByIdGet>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof branchesByIdGet>>,
          TError,
          Awaited<ReturnType<typeof branchesByIdGet>>
        > , 'initialData'
      >, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useBranchesByIdGet<TData = Awaited<ReturnType<typeof branchesByIdGet>>, TError = ErrorType<unknown>>(
 id: string, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof branchesByIdGet>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof branchesByIdGet>>,
          TError,
          Awaited<ReturnType<typeof branchesByIdGet>>
        > , 'initialData'
      >, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useBranchesByIdGet<TData = Awaited<ReturnType<typeof branchesByIdGet>>, TError = ErrorType<unknown>>(
 id: string, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof branchesByIdGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useBranchesByIdGet<TData = Awaited<ReturnType<typeof branchesByIdGet>>, TError = ErrorType<unknown>>(
 id: string, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof branchesByIdGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getBranchesByIdGetQueryOptions(id,options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return withQueryKey(query, queryOptions.queryKey);
}






export const branchesByIdPut = (
    id: string,
    updateBranchRequest: BodyType<UpdateBranchRequest>,
 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/branches/${id}`, method: 'PUT',
      headers: {'Content-Type': 'application/json-patch+json', },
      data: updateBranchRequest, signal
    },
      options);
    }




export const getBranchesByIdPutMutationKey = () => ['branchesByIdPut'] as const;

export const getBranchesByIdPutMutationOptions = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof branchesByIdPut>>, TError,BranchesByIdPutMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
): UseMutationOptions<Awaited<ReturnType<typeof branchesByIdPut>>, TError,BranchesByIdPutMutationVariables, TContext> => {

const mutationKey = getBranchesByIdPutMutationKey();
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof branchesByIdPut>>, BranchesByIdPutMutationVariables> = (props) => {
          const {id,data} = props ?? {};

          return  branchesByIdPut(id,data,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type BranchesByIdPutMutationResult = NonNullable<Awaited<ReturnType<typeof branchesByIdPut>>>
    export type BranchesByIdPutMutationBody = BodyType<UpdateBranchRequest>
    export type BranchesByIdPutMutationError = ErrorType<unknown>
    export type BranchesByIdPutMutationVariables = {id: string;data: BodyType<UpdateBranchRequest>}

    export const useBranchesByIdPut = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof branchesByIdPut>>, TError,BranchesByIdPutMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof branchesByIdPut>>,
        TError,
        BranchesByIdPutMutationVariables,
        TContext
      > => {
      return useMutation(getBranchesByIdPutMutationOptions(options), queryClient);
    }
    export const branchesByIdActivatePost = (
    id: string,
 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/branches/${id}/activate`, method: 'POST', signal
    },
      options);
    }




export const getBranchesByIdActivatePostMutationKey = () => ['branchesByIdActivatePost'] as const;

export const getBranchesByIdActivatePostMutationOptions = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof branchesByIdActivatePost>>, TError,BranchesByIdActivatePostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
): UseMutationOptions<Awaited<ReturnType<typeof branchesByIdActivatePost>>, TError,BranchesByIdActivatePostMutationVariables, TContext> => {

const mutationKey = getBranchesByIdActivatePostMutationKey();
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof branchesByIdActivatePost>>, BranchesByIdActivatePostMutationVariables> = (props) => {
          const {id} = props ?? {};

          return  branchesByIdActivatePost(id,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type BranchesByIdActivatePostMutationResult = NonNullable<Awaited<ReturnType<typeof branchesByIdActivatePost>>>

    export type BranchesByIdActivatePostMutationError = ErrorType<unknown>
    export type BranchesByIdActivatePostMutationVariables = {id: string}

    export const useBranchesByIdActivatePost = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof branchesByIdActivatePost>>, TError,BranchesByIdActivatePostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof branchesByIdActivatePost>>,
        TError,
        BranchesByIdActivatePostMutationVariables,
        TContext
      > => {
      return useMutation(getBranchesByIdActivatePostMutationOptions(options), queryClient);
    }
    export const branchesByIdDeactivatePost = (
    id: string,
 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/branches/${id}/deactivate`, method: 'POST', signal
    },
      options);
    }




export const getBranchesByIdDeactivatePostMutationKey = () => ['branchesByIdDeactivatePost'] as const;

export const getBranchesByIdDeactivatePostMutationOptions = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof branchesByIdDeactivatePost>>, TError,BranchesByIdDeactivatePostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
): UseMutationOptions<Awaited<ReturnType<typeof branchesByIdDeactivatePost>>, TError,BranchesByIdDeactivatePostMutationVariables, TContext> => {

const mutationKey = getBranchesByIdDeactivatePostMutationKey();
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof branchesByIdDeactivatePost>>, BranchesByIdDeactivatePostMutationVariables> = (props) => {
          const {id} = props ?? {};

          return  branchesByIdDeactivatePost(id,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type BranchesByIdDeactivatePostMutationResult = NonNullable<Awaited<ReturnType<typeof branchesByIdDeactivatePost>>>

    export type BranchesByIdDeactivatePostMutationError = ErrorType<unknown>
    export type BranchesByIdDeactivatePostMutationVariables = {id: string}

    export const useBranchesByIdDeactivatePost = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof branchesByIdDeactivatePost>>, TError,BranchesByIdDeactivatePostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof branchesByIdDeactivatePost>>,
        TError,
        BranchesByIdDeactivatePostMutationVariables,
        TContext
      > => {
      return useMutation(getBranchesByIdDeactivatePostMutationOptions(options), queryClient);
    }
