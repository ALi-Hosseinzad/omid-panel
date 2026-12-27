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
  ChangePanelUserRolesRequest,
  CreatePanelUserRequest,
  PanelUsersGetParams,
  ResetPanelUserPasswordRequest,
  UpdatePanelUserRequest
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

export const panelUsersGet = (
    params?: PanelUsersGetParams,
 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/panel-users`, method: 'GET',
        params, signal
    },
      options);
    }




export const getPanelUsersGetQueryKey = (params?: PanelUsersGetParams,) => {
    return [
    `/api/v1/panel-users`, ...(params ? [params] : [])
    ] as const;
    }


export const getPanelUsersGetQueryOptions = <TData = Awaited<ReturnType<typeof panelUsersGet>>, TError = ErrorType<unknown>>(params?: PanelUsersGetParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof panelUsersGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getPanelUsersGetQueryKey(params);



    const queryFn: QueryFunction<Awaited<ReturnType<typeof panelUsersGet>>> = ({ signal }) => panelUsersGet(params, requestOptions, signal);





   return  { queryKey, queryFn, ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof panelUsersGet>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type PanelUsersGetQueryResult = NonNullable<Awaited<ReturnType<typeof panelUsersGet>>>
export type PanelUsersGetQueryError = ErrorType<unknown>


export function usePanelUsersGet<TData = Awaited<ReturnType<typeof panelUsersGet>>, TError = ErrorType<unknown>>(
 params: undefined |  PanelUsersGetParams, options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof panelUsersGet>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof panelUsersGet>>,
          TError,
          Awaited<ReturnType<typeof panelUsersGet>>
        > , 'initialData'
      >, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function usePanelUsersGet<TData = Awaited<ReturnType<typeof panelUsersGet>>, TError = ErrorType<unknown>>(
 params?: PanelUsersGetParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof panelUsersGet>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof panelUsersGet>>,
          TError,
          Awaited<ReturnType<typeof panelUsersGet>>
        > , 'initialData'
      >, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function usePanelUsersGet<TData = Awaited<ReturnType<typeof panelUsersGet>>, TError = ErrorType<unknown>>(
 params?: PanelUsersGetParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof panelUsersGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function usePanelUsersGet<TData = Awaited<ReturnType<typeof panelUsersGet>>, TError = ErrorType<unknown>>(
 params?: PanelUsersGetParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof panelUsersGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getPanelUsersGetQueryOptions(params,options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return withQueryKey(query, queryOptions.queryKey);
}






export const panelUsersPost = (
    createPanelUserRequest: BodyType<CreatePanelUserRequest>,
 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/panel-users`, method: 'POST',
      headers: {'Content-Type': 'application/json-patch+json', },
      data: createPanelUserRequest, signal
    },
      options);
    }




export const getPanelUsersPostMutationKey = () => ['panelUsersPost'] as const;

export const getPanelUsersPostMutationOptions = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof panelUsersPost>>, TError,PanelUsersPostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
): UseMutationOptions<Awaited<ReturnType<typeof panelUsersPost>>, TError,PanelUsersPostMutationVariables, TContext> => {

const mutationKey = getPanelUsersPostMutationKey();
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof panelUsersPost>>, PanelUsersPostMutationVariables> = (props) => {
          const {data} = props ?? {};

          return  panelUsersPost(data,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type PanelUsersPostMutationResult = NonNullable<Awaited<ReturnType<typeof panelUsersPost>>>
    export type PanelUsersPostMutationBody = BodyType<CreatePanelUserRequest>
    export type PanelUsersPostMutationError = ErrorType<unknown>
    export type PanelUsersPostMutationVariables = {data: BodyType<CreatePanelUserRequest>}

    export const usePanelUsersPost = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof panelUsersPost>>, TError,PanelUsersPostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof panelUsersPost>>,
        TError,
        PanelUsersPostMutationVariables,
        TContext
      > => {
      return useMutation(getPanelUsersPostMutationOptions(options), queryClient);
    }
    export const panelUsersByIdGet = (
    id: string,
 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/panel-users/${id}`, method: 'GET', signal
    },
      options);
    }




export const getPanelUsersByIdGetQueryKey = (id: string,) => {
    return [
    `/api/v1/panel-users/${id}`
    ] as const;
    }


export const getPanelUsersByIdGetQueryOptions = <TData = Awaited<ReturnType<typeof panelUsersByIdGet>>, TError = ErrorType<unknown>>(id: string, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof panelUsersByIdGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getPanelUsersByIdGetQueryKey(id);



    const queryFn: QueryFunction<Awaited<ReturnType<typeof panelUsersByIdGet>>> = ({ signal }) => panelUsersByIdGet(id, requestOptions, signal);





   return  { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof panelUsersByIdGet>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type PanelUsersByIdGetQueryResult = NonNullable<Awaited<ReturnType<typeof panelUsersByIdGet>>>
export type PanelUsersByIdGetQueryError = ErrorType<unknown>


export function usePanelUsersByIdGet<TData = Awaited<ReturnType<typeof panelUsersByIdGet>>, TError = ErrorType<unknown>>(
 id: string, options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof panelUsersByIdGet>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof panelUsersByIdGet>>,
          TError,
          Awaited<ReturnType<typeof panelUsersByIdGet>>
        > , 'initialData'
      >, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function usePanelUsersByIdGet<TData = Awaited<ReturnType<typeof panelUsersByIdGet>>, TError = ErrorType<unknown>>(
 id: string, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof panelUsersByIdGet>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof panelUsersByIdGet>>,
          TError,
          Awaited<ReturnType<typeof panelUsersByIdGet>>
        > , 'initialData'
      >, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function usePanelUsersByIdGet<TData = Awaited<ReturnType<typeof panelUsersByIdGet>>, TError = ErrorType<unknown>>(
 id: string, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof panelUsersByIdGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function usePanelUsersByIdGet<TData = Awaited<ReturnType<typeof panelUsersByIdGet>>, TError = ErrorType<unknown>>(
 id: string, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof panelUsersByIdGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getPanelUsersByIdGetQueryOptions(id,options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return withQueryKey(query, queryOptions.queryKey);
}






export const panelUsersByIdPut = (
    id: string,
    updatePanelUserRequest: BodyType<UpdatePanelUserRequest>,
 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/panel-users/${id}`, method: 'PUT',
      headers: {'Content-Type': 'application/json-patch+json', },
      data: updatePanelUserRequest, signal
    },
      options);
    }




export const getPanelUsersByIdPutMutationKey = () => ['panelUsersByIdPut'] as const;

export const getPanelUsersByIdPutMutationOptions = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof panelUsersByIdPut>>, TError,PanelUsersByIdPutMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
): UseMutationOptions<Awaited<ReturnType<typeof panelUsersByIdPut>>, TError,PanelUsersByIdPutMutationVariables, TContext> => {

const mutationKey = getPanelUsersByIdPutMutationKey();
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof panelUsersByIdPut>>, PanelUsersByIdPutMutationVariables> = (props) => {
          const {id,data} = props ?? {};

          return  panelUsersByIdPut(id,data,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type PanelUsersByIdPutMutationResult = NonNullable<Awaited<ReturnType<typeof panelUsersByIdPut>>>
    export type PanelUsersByIdPutMutationBody = BodyType<UpdatePanelUserRequest>
    export type PanelUsersByIdPutMutationError = ErrorType<unknown>
    export type PanelUsersByIdPutMutationVariables = {id: string;data: BodyType<UpdatePanelUserRequest>}

    export const usePanelUsersByIdPut = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof panelUsersByIdPut>>, TError,PanelUsersByIdPutMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof panelUsersByIdPut>>,
        TError,
        PanelUsersByIdPutMutationVariables,
        TContext
      > => {
      return useMutation(getPanelUsersByIdPutMutationOptions(options), queryClient);
    }
    export const panelUsersByIdRolesPut = (
    id: string,
    changePanelUserRolesRequest: BodyType<ChangePanelUserRolesRequest>,
 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/panel-users/${id}/roles`, method: 'PUT',
      headers: {'Content-Type': 'application/json-patch+json', },
      data: changePanelUserRolesRequest, signal
    },
      options);
    }




export const getPanelUsersByIdRolesPutMutationKey = () => ['panelUsersByIdRolesPut'] as const;

export const getPanelUsersByIdRolesPutMutationOptions = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof panelUsersByIdRolesPut>>, TError,PanelUsersByIdRolesPutMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
): UseMutationOptions<Awaited<ReturnType<typeof panelUsersByIdRolesPut>>, TError,PanelUsersByIdRolesPutMutationVariables, TContext> => {

const mutationKey = getPanelUsersByIdRolesPutMutationKey();
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof panelUsersByIdRolesPut>>, PanelUsersByIdRolesPutMutationVariables> = (props) => {
          const {id,data} = props ?? {};

          return  panelUsersByIdRolesPut(id,data,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type PanelUsersByIdRolesPutMutationResult = NonNullable<Awaited<ReturnType<typeof panelUsersByIdRolesPut>>>
    export type PanelUsersByIdRolesPutMutationBody = BodyType<ChangePanelUserRolesRequest>
    export type PanelUsersByIdRolesPutMutationError = ErrorType<unknown>
    export type PanelUsersByIdRolesPutMutationVariables = {id: string;data: BodyType<ChangePanelUserRolesRequest>}

    export const usePanelUsersByIdRolesPut = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof panelUsersByIdRolesPut>>, TError,PanelUsersByIdRolesPutMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof panelUsersByIdRolesPut>>,
        TError,
        PanelUsersByIdRolesPutMutationVariables,
        TContext
      > => {
      return useMutation(getPanelUsersByIdRolesPutMutationOptions(options), queryClient);
    }
    export const panelUsersByIdActivatePost = (
    id: string,
 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/panel-users/${id}/activate`, method: 'POST', signal
    },
      options);
    }




export const getPanelUsersByIdActivatePostMutationKey = () => ['panelUsersByIdActivatePost'] as const;

export const getPanelUsersByIdActivatePostMutationOptions = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof panelUsersByIdActivatePost>>, TError,PanelUsersByIdActivatePostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
): UseMutationOptions<Awaited<ReturnType<typeof panelUsersByIdActivatePost>>, TError,PanelUsersByIdActivatePostMutationVariables, TContext> => {

const mutationKey = getPanelUsersByIdActivatePostMutationKey();
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof panelUsersByIdActivatePost>>, PanelUsersByIdActivatePostMutationVariables> = (props) => {
          const {id} = props ?? {};

          return  panelUsersByIdActivatePost(id,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type PanelUsersByIdActivatePostMutationResult = NonNullable<Awaited<ReturnType<typeof panelUsersByIdActivatePost>>>

    export type PanelUsersByIdActivatePostMutationError = ErrorType<unknown>
    export type PanelUsersByIdActivatePostMutationVariables = {id: string}

    export const usePanelUsersByIdActivatePost = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof panelUsersByIdActivatePost>>, TError,PanelUsersByIdActivatePostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof panelUsersByIdActivatePost>>,
        TError,
        PanelUsersByIdActivatePostMutationVariables,
        TContext
      > => {
      return useMutation(getPanelUsersByIdActivatePostMutationOptions(options), queryClient);
    }
    export const panelUsersByIdDeactivatePost = (
    id: string,
 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/panel-users/${id}/deactivate`, method: 'POST', signal
    },
      options);
    }




export const getPanelUsersByIdDeactivatePostMutationKey = () => ['panelUsersByIdDeactivatePost'] as const;

export const getPanelUsersByIdDeactivatePostMutationOptions = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof panelUsersByIdDeactivatePost>>, TError,PanelUsersByIdDeactivatePostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
): UseMutationOptions<Awaited<ReturnType<typeof panelUsersByIdDeactivatePost>>, TError,PanelUsersByIdDeactivatePostMutationVariables, TContext> => {

const mutationKey = getPanelUsersByIdDeactivatePostMutationKey();
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof panelUsersByIdDeactivatePost>>, PanelUsersByIdDeactivatePostMutationVariables> = (props) => {
          const {id} = props ?? {};

          return  panelUsersByIdDeactivatePost(id,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type PanelUsersByIdDeactivatePostMutationResult = NonNullable<Awaited<ReturnType<typeof panelUsersByIdDeactivatePost>>>

    export type PanelUsersByIdDeactivatePostMutationError = ErrorType<unknown>
    export type PanelUsersByIdDeactivatePostMutationVariables = {id: string}

    export const usePanelUsersByIdDeactivatePost = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof panelUsersByIdDeactivatePost>>, TError,PanelUsersByIdDeactivatePostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof panelUsersByIdDeactivatePost>>,
        TError,
        PanelUsersByIdDeactivatePostMutationVariables,
        TContext
      > => {
      return useMutation(getPanelUsersByIdDeactivatePostMutationOptions(options), queryClient);
    }
    export const panelUsersByIdResetPasswordPost = (
    id: string,
    resetPanelUserPasswordRequest: BodyType<ResetPanelUserPasswordRequest>,
 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/panel-users/${id}/reset-password`, method: 'POST',
      headers: {'Content-Type': 'application/json-patch+json', },
      data: resetPanelUserPasswordRequest, signal
    },
      options);
    }




export const getPanelUsersByIdResetPasswordPostMutationKey = () => ['panelUsersByIdResetPasswordPost'] as const;

export const getPanelUsersByIdResetPasswordPostMutationOptions = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof panelUsersByIdResetPasswordPost>>, TError,PanelUsersByIdResetPasswordPostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
): UseMutationOptions<Awaited<ReturnType<typeof panelUsersByIdResetPasswordPost>>, TError,PanelUsersByIdResetPasswordPostMutationVariables, TContext> => {

const mutationKey = getPanelUsersByIdResetPasswordPostMutationKey();
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof panelUsersByIdResetPasswordPost>>, PanelUsersByIdResetPasswordPostMutationVariables> = (props) => {
          const {id,data} = props ?? {};

          return  panelUsersByIdResetPasswordPost(id,data,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type PanelUsersByIdResetPasswordPostMutationResult = NonNullable<Awaited<ReturnType<typeof panelUsersByIdResetPasswordPost>>>
    export type PanelUsersByIdResetPasswordPostMutationBody = BodyType<ResetPanelUserPasswordRequest>
    export type PanelUsersByIdResetPasswordPostMutationError = ErrorType<unknown>
    export type PanelUsersByIdResetPasswordPostMutationVariables = {id: string;data: BodyType<ResetPanelUserPasswordRequest>}

    export const usePanelUsersByIdResetPasswordPost = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof panelUsersByIdResetPasswordPost>>, TError,PanelUsersByIdResetPasswordPostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof panelUsersByIdResetPasswordPost>>,
        TError,
        PanelUsersByIdResetPasswordPostMutationVariables,
        TContext
      > => {
      return useMutation(getPanelUsersByIdResetPasswordPostMutationOptions(options), queryClient);
    }
    export const panelUsersByIdRevokeSessionsPost = (
    id: string,
 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/panel-users/${id}/revoke-sessions`, method: 'POST', signal
    },
      options);
    }




export const getPanelUsersByIdRevokeSessionsPostMutationKey = () => ['panelUsersByIdRevokeSessionsPost'] as const;

export const getPanelUsersByIdRevokeSessionsPostMutationOptions = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof panelUsersByIdRevokeSessionsPost>>, TError,PanelUsersByIdRevokeSessionsPostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
): UseMutationOptions<Awaited<ReturnType<typeof panelUsersByIdRevokeSessionsPost>>, TError,PanelUsersByIdRevokeSessionsPostMutationVariables, TContext> => {

const mutationKey = getPanelUsersByIdRevokeSessionsPostMutationKey();
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof panelUsersByIdRevokeSessionsPost>>, PanelUsersByIdRevokeSessionsPostMutationVariables> = (props) => {
          const {id} = props ?? {};

          return  panelUsersByIdRevokeSessionsPost(id,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type PanelUsersByIdRevokeSessionsPostMutationResult = NonNullable<Awaited<ReturnType<typeof panelUsersByIdRevokeSessionsPost>>>

    export type PanelUsersByIdRevokeSessionsPostMutationError = ErrorType<unknown>
    export type PanelUsersByIdRevokeSessionsPostMutationVariables = {id: string}

    export const usePanelUsersByIdRevokeSessionsPost = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof panelUsersByIdRevokeSessionsPost>>, TError,PanelUsersByIdRevokeSessionsPostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof panelUsersByIdRevokeSessionsPost>>,
        TError,
        PanelUsersByIdRevokeSessionsPostMutationVariables,
        TContext
      > => {
      return useMutation(getPanelUsersByIdRevokeSessionsPostMutationOptions(options), queryClient);
    }
