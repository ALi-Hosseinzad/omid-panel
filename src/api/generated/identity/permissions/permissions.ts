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
  CreatePermissionRequest,
  PermissionsGetParams,
  UpdatePermissionRequest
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

export const permissionsGet = (
    params?: PermissionsGetParams,
 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/permissions`, method: 'GET',
        params, signal
    },
      options);
    }




export const getPermissionsGetQueryKey = (params?: PermissionsGetParams,) => {
    return [
    `/api/v1/permissions`, ...(params ? [params] : [])
    ] as const;
    }


export const getPermissionsGetQueryOptions = <TData = Awaited<ReturnType<typeof permissionsGet>>, TError = ErrorType<unknown>>(params?: PermissionsGetParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof permissionsGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getPermissionsGetQueryKey(params);



    const queryFn: QueryFunction<Awaited<ReturnType<typeof permissionsGet>>> = ({ signal }) => permissionsGet(params, requestOptions, signal);





   return  { queryKey, queryFn, ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof permissionsGet>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type PermissionsGetQueryResult = NonNullable<Awaited<ReturnType<typeof permissionsGet>>>
export type PermissionsGetQueryError = ErrorType<unknown>


export function usePermissionsGet<TData = Awaited<ReturnType<typeof permissionsGet>>, TError = ErrorType<unknown>>(
 params: undefined |  PermissionsGetParams, options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof permissionsGet>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof permissionsGet>>,
          TError,
          Awaited<ReturnType<typeof permissionsGet>>
        > , 'initialData'
      >, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function usePermissionsGet<TData = Awaited<ReturnType<typeof permissionsGet>>, TError = ErrorType<unknown>>(
 params?: PermissionsGetParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof permissionsGet>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof permissionsGet>>,
          TError,
          Awaited<ReturnType<typeof permissionsGet>>
        > , 'initialData'
      >, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function usePermissionsGet<TData = Awaited<ReturnType<typeof permissionsGet>>, TError = ErrorType<unknown>>(
 params?: PermissionsGetParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof permissionsGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function usePermissionsGet<TData = Awaited<ReturnType<typeof permissionsGet>>, TError = ErrorType<unknown>>(
 params?: PermissionsGetParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof permissionsGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getPermissionsGetQueryOptions(params,options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return withQueryKey(query, queryOptions.queryKey);
}






export const permissionsPost = (
    createPermissionRequest: BodyType<CreatePermissionRequest>,
 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/permissions`, method: 'POST',
      headers: {'Content-Type': 'application/json-patch+json', },
      data: createPermissionRequest, signal
    },
      options);
    }




export const getPermissionsPostMutationKey = () => ['permissionsPost'] as const;

export const getPermissionsPostMutationOptions = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof permissionsPost>>, TError,PermissionsPostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
): UseMutationOptions<Awaited<ReturnType<typeof permissionsPost>>, TError,PermissionsPostMutationVariables, TContext> => {

const mutationKey = getPermissionsPostMutationKey();
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof permissionsPost>>, PermissionsPostMutationVariables> = (props) => {
          const {data} = props ?? {};

          return  permissionsPost(data,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type PermissionsPostMutationResult = NonNullable<Awaited<ReturnType<typeof permissionsPost>>>
    export type PermissionsPostMutationBody = BodyType<CreatePermissionRequest>
    export type PermissionsPostMutationError = ErrorType<unknown>
    export type PermissionsPostMutationVariables = {data: BodyType<CreatePermissionRequest>}

    export const usePermissionsPost = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof permissionsPost>>, TError,PermissionsPostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof permissionsPost>>,
        TError,
        PermissionsPostMutationVariables,
        TContext
      > => {
      return useMutation(getPermissionsPostMutationOptions(options), queryClient);
    }
    export const permissionsByIdGet = (
    id: string,
 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/permissions/${id}`, method: 'GET', signal
    },
      options);
    }




export const getPermissionsByIdGetQueryKey = (id: string,) => {
    return [
    `/api/v1/permissions/${id}`
    ] as const;
    }


export const getPermissionsByIdGetQueryOptions = <TData = Awaited<ReturnType<typeof permissionsByIdGet>>, TError = ErrorType<unknown>>(id: string, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof permissionsByIdGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getPermissionsByIdGetQueryKey(id);



    const queryFn: QueryFunction<Awaited<ReturnType<typeof permissionsByIdGet>>> = ({ signal }) => permissionsByIdGet(id, requestOptions, signal);





   return  { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof permissionsByIdGet>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type PermissionsByIdGetQueryResult = NonNullable<Awaited<ReturnType<typeof permissionsByIdGet>>>
export type PermissionsByIdGetQueryError = ErrorType<unknown>


export function usePermissionsByIdGet<TData = Awaited<ReturnType<typeof permissionsByIdGet>>, TError = ErrorType<unknown>>(
 id: string, options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof permissionsByIdGet>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof permissionsByIdGet>>,
          TError,
          Awaited<ReturnType<typeof permissionsByIdGet>>
        > , 'initialData'
      >, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function usePermissionsByIdGet<TData = Awaited<ReturnType<typeof permissionsByIdGet>>, TError = ErrorType<unknown>>(
 id: string, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof permissionsByIdGet>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof permissionsByIdGet>>,
          TError,
          Awaited<ReturnType<typeof permissionsByIdGet>>
        > , 'initialData'
      >, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function usePermissionsByIdGet<TData = Awaited<ReturnType<typeof permissionsByIdGet>>, TError = ErrorType<unknown>>(
 id: string, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof permissionsByIdGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function usePermissionsByIdGet<TData = Awaited<ReturnType<typeof permissionsByIdGet>>, TError = ErrorType<unknown>>(
 id: string, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof permissionsByIdGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getPermissionsByIdGetQueryOptions(id,options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return withQueryKey(query, queryOptions.queryKey);
}






export const permissionsByIdPut = (
    id: string,
    updatePermissionRequest: BodyType<UpdatePermissionRequest>,
 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/permissions/${id}`, method: 'PUT',
      headers: {'Content-Type': 'application/json-patch+json', },
      data: updatePermissionRequest, signal
    },
      options);
    }




export const getPermissionsByIdPutMutationKey = () => ['permissionsByIdPut'] as const;

export const getPermissionsByIdPutMutationOptions = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof permissionsByIdPut>>, TError,PermissionsByIdPutMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
): UseMutationOptions<Awaited<ReturnType<typeof permissionsByIdPut>>, TError,PermissionsByIdPutMutationVariables, TContext> => {

const mutationKey = getPermissionsByIdPutMutationKey();
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof permissionsByIdPut>>, PermissionsByIdPutMutationVariables> = (props) => {
          const {id,data} = props ?? {};

          return  permissionsByIdPut(id,data,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type PermissionsByIdPutMutationResult = NonNullable<Awaited<ReturnType<typeof permissionsByIdPut>>>
    export type PermissionsByIdPutMutationBody = BodyType<UpdatePermissionRequest>
    export type PermissionsByIdPutMutationError = ErrorType<unknown>
    export type PermissionsByIdPutMutationVariables = {id: string;data: BodyType<UpdatePermissionRequest>}

    export const usePermissionsByIdPut = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof permissionsByIdPut>>, TError,PermissionsByIdPutMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof permissionsByIdPut>>,
        TError,
        PermissionsByIdPutMutationVariables,
        TContext
      > => {
      return useMutation(getPermissionsByIdPutMutationOptions(options), queryClient);
    }
    export const permissionsByIdActivatePost = (
    id: string,
 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/permissions/${id}/activate`, method: 'POST', signal
    },
      options);
    }




export const getPermissionsByIdActivatePostMutationKey = () => ['permissionsByIdActivatePost'] as const;

export const getPermissionsByIdActivatePostMutationOptions = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof permissionsByIdActivatePost>>, TError,PermissionsByIdActivatePostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
): UseMutationOptions<Awaited<ReturnType<typeof permissionsByIdActivatePost>>, TError,PermissionsByIdActivatePostMutationVariables, TContext> => {

const mutationKey = getPermissionsByIdActivatePostMutationKey();
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof permissionsByIdActivatePost>>, PermissionsByIdActivatePostMutationVariables> = (props) => {
          const {id} = props ?? {};

          return  permissionsByIdActivatePost(id,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type PermissionsByIdActivatePostMutationResult = NonNullable<Awaited<ReturnType<typeof permissionsByIdActivatePost>>>

    export type PermissionsByIdActivatePostMutationError = ErrorType<unknown>
    export type PermissionsByIdActivatePostMutationVariables = {id: string}

    export const usePermissionsByIdActivatePost = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof permissionsByIdActivatePost>>, TError,PermissionsByIdActivatePostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof permissionsByIdActivatePost>>,
        TError,
        PermissionsByIdActivatePostMutationVariables,
        TContext
      > => {
      return useMutation(getPermissionsByIdActivatePostMutationOptions(options), queryClient);
    }
    export const permissionsByIdDeactivatePost = (
    id: string,
 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/permissions/${id}/deactivate`, method: 'POST', signal
    },
      options);
    }




export const getPermissionsByIdDeactivatePostMutationKey = () => ['permissionsByIdDeactivatePost'] as const;

export const getPermissionsByIdDeactivatePostMutationOptions = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof permissionsByIdDeactivatePost>>, TError,PermissionsByIdDeactivatePostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
): UseMutationOptions<Awaited<ReturnType<typeof permissionsByIdDeactivatePost>>, TError,PermissionsByIdDeactivatePostMutationVariables, TContext> => {

const mutationKey = getPermissionsByIdDeactivatePostMutationKey();
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof permissionsByIdDeactivatePost>>, PermissionsByIdDeactivatePostMutationVariables> = (props) => {
          const {id} = props ?? {};

          return  permissionsByIdDeactivatePost(id,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type PermissionsByIdDeactivatePostMutationResult = NonNullable<Awaited<ReturnType<typeof permissionsByIdDeactivatePost>>>

    export type PermissionsByIdDeactivatePostMutationError = ErrorType<unknown>
    export type PermissionsByIdDeactivatePostMutationVariables = {id: string}

    export const usePermissionsByIdDeactivatePost = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof permissionsByIdDeactivatePost>>, TError,PermissionsByIdDeactivatePostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof permissionsByIdDeactivatePost>>,
        TError,
        PermissionsByIdDeactivatePostMutationVariables,
        TContext
      > => {
      return useMutation(getPermissionsByIdDeactivatePostMutationOptions(options), queryClient);
    }
