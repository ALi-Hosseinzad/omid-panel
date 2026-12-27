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
  CreateRoleRequest,
  RolesGetParams,
  UpdateRoleRequest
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

export const rolesGet = (
    params?: RolesGetParams,
 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/roles`, method: 'GET',
        params, signal
    },
      options);
    }




export const getRolesGetQueryKey = (params?: RolesGetParams,) => {
    return [
    `/api/v1/roles`, ...(params ? [params] : [])
    ] as const;
    }


export const getRolesGetQueryOptions = <TData = Awaited<ReturnType<typeof rolesGet>>, TError = ErrorType<unknown>>(params?: RolesGetParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof rolesGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getRolesGetQueryKey(params);



    const queryFn: QueryFunction<Awaited<ReturnType<typeof rolesGet>>> = ({ signal }) => rolesGet(params, requestOptions, signal);





   return  { queryKey, queryFn, ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof rolesGet>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type RolesGetQueryResult = NonNullable<Awaited<ReturnType<typeof rolesGet>>>
export type RolesGetQueryError = ErrorType<unknown>


export function useRolesGet<TData = Awaited<ReturnType<typeof rolesGet>>, TError = ErrorType<unknown>>(
 params: undefined |  RolesGetParams, options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof rolesGet>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof rolesGet>>,
          TError,
          Awaited<ReturnType<typeof rolesGet>>
        > , 'initialData'
      >, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useRolesGet<TData = Awaited<ReturnType<typeof rolesGet>>, TError = ErrorType<unknown>>(
 params?: RolesGetParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof rolesGet>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof rolesGet>>,
          TError,
          Awaited<ReturnType<typeof rolesGet>>
        > , 'initialData'
      >, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useRolesGet<TData = Awaited<ReturnType<typeof rolesGet>>, TError = ErrorType<unknown>>(
 params?: RolesGetParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof rolesGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useRolesGet<TData = Awaited<ReturnType<typeof rolesGet>>, TError = ErrorType<unknown>>(
 params?: RolesGetParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof rolesGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getRolesGetQueryOptions(params,options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return withQueryKey(query, queryOptions.queryKey);
}






export const rolesPost = (
    createRoleRequest: BodyType<CreateRoleRequest>,
 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/roles`, method: 'POST',
      headers: {'Content-Type': 'application/json-patch+json', },
      data: createRoleRequest, signal
    },
      options);
    }




export const getRolesPostMutationKey = () => ['rolesPost'] as const;

export const getRolesPostMutationOptions = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof rolesPost>>, TError,RolesPostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
): UseMutationOptions<Awaited<ReturnType<typeof rolesPost>>, TError,RolesPostMutationVariables, TContext> => {

const mutationKey = getRolesPostMutationKey();
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof rolesPost>>, RolesPostMutationVariables> = (props) => {
          const {data} = props ?? {};

          return  rolesPost(data,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type RolesPostMutationResult = NonNullable<Awaited<ReturnType<typeof rolesPost>>>
    export type RolesPostMutationBody = BodyType<CreateRoleRequest>
    export type RolesPostMutationError = ErrorType<unknown>
    export type RolesPostMutationVariables = {data: BodyType<CreateRoleRequest>}

    export const useRolesPost = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof rolesPost>>, TError,RolesPostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof rolesPost>>,
        TError,
        RolesPostMutationVariables,
        TContext
      > => {
      return useMutation(getRolesPostMutationOptions(options), queryClient);
    }
    export const rolesAccessMatrixGet = (

 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/roles/access-matrix`, method: 'GET', signal
    },
      options);
    }




export const getRolesAccessMatrixGetQueryKey = () => {
    return [
    `/api/v1/roles/access-matrix`
    ] as const;
    }


export const getRolesAccessMatrixGetQueryOptions = <TData = Awaited<ReturnType<typeof rolesAccessMatrixGet>>, TError = ErrorType<unknown>>( options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof rolesAccessMatrixGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getRolesAccessMatrixGetQueryKey();



    const queryFn: QueryFunction<Awaited<ReturnType<typeof rolesAccessMatrixGet>>> = ({ signal }) => rolesAccessMatrixGet(requestOptions, signal);





   return  { queryKey, queryFn, ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof rolesAccessMatrixGet>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type RolesAccessMatrixGetQueryResult = NonNullable<Awaited<ReturnType<typeof rolesAccessMatrixGet>>>
export type RolesAccessMatrixGetQueryError = ErrorType<unknown>


export function useRolesAccessMatrixGet<TData = Awaited<ReturnType<typeof rolesAccessMatrixGet>>, TError = ErrorType<unknown>>(
  options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof rolesAccessMatrixGet>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof rolesAccessMatrixGet>>,
          TError,
          Awaited<ReturnType<typeof rolesAccessMatrixGet>>
        > , 'initialData'
      >, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useRolesAccessMatrixGet<TData = Awaited<ReturnType<typeof rolesAccessMatrixGet>>, TError = ErrorType<unknown>>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof rolesAccessMatrixGet>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof rolesAccessMatrixGet>>,
          TError,
          Awaited<ReturnType<typeof rolesAccessMatrixGet>>
        > , 'initialData'
      >, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useRolesAccessMatrixGet<TData = Awaited<ReturnType<typeof rolesAccessMatrixGet>>, TError = ErrorType<unknown>>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof rolesAccessMatrixGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useRolesAccessMatrixGet<TData = Awaited<ReturnType<typeof rolesAccessMatrixGet>>, TError = ErrorType<unknown>>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof rolesAccessMatrixGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getRolesAccessMatrixGetQueryOptions(options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return withQueryKey(query, queryOptions.queryKey);
}






export const rolesByIdGet = (
    id: string,
 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/roles/${id}`, method: 'GET', signal
    },
      options);
    }




export const getRolesByIdGetQueryKey = (id: string,) => {
    return [
    `/api/v1/roles/${id}`
    ] as const;
    }


export const getRolesByIdGetQueryOptions = <TData = Awaited<ReturnType<typeof rolesByIdGet>>, TError = ErrorType<unknown>>(id: string, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof rolesByIdGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getRolesByIdGetQueryKey(id);



    const queryFn: QueryFunction<Awaited<ReturnType<typeof rolesByIdGet>>> = ({ signal }) => rolesByIdGet(id, requestOptions, signal);





   return  { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof rolesByIdGet>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type RolesByIdGetQueryResult = NonNullable<Awaited<ReturnType<typeof rolesByIdGet>>>
export type RolesByIdGetQueryError = ErrorType<unknown>


export function useRolesByIdGet<TData = Awaited<ReturnType<typeof rolesByIdGet>>, TError = ErrorType<unknown>>(
 id: string, options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof rolesByIdGet>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof rolesByIdGet>>,
          TError,
          Awaited<ReturnType<typeof rolesByIdGet>>
        > , 'initialData'
      >, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useRolesByIdGet<TData = Awaited<ReturnType<typeof rolesByIdGet>>, TError = ErrorType<unknown>>(
 id: string, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof rolesByIdGet>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof rolesByIdGet>>,
          TError,
          Awaited<ReturnType<typeof rolesByIdGet>>
        > , 'initialData'
      >, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useRolesByIdGet<TData = Awaited<ReturnType<typeof rolesByIdGet>>, TError = ErrorType<unknown>>(
 id: string, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof rolesByIdGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useRolesByIdGet<TData = Awaited<ReturnType<typeof rolesByIdGet>>, TError = ErrorType<unknown>>(
 id: string, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof rolesByIdGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getRolesByIdGetQueryOptions(id,options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return withQueryKey(query, queryOptions.queryKey);
}






export const rolesByIdPut = (
    id: string,
    updateRoleRequest: BodyType<UpdateRoleRequest>,
 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/roles/${id}`, method: 'PUT',
      headers: {'Content-Type': 'application/json-patch+json', },
      data: updateRoleRequest, signal
    },
      options);
    }




export const getRolesByIdPutMutationKey = () => ['rolesByIdPut'] as const;

export const getRolesByIdPutMutationOptions = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof rolesByIdPut>>, TError,RolesByIdPutMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
): UseMutationOptions<Awaited<ReturnType<typeof rolesByIdPut>>, TError,RolesByIdPutMutationVariables, TContext> => {

const mutationKey = getRolesByIdPutMutationKey();
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof rolesByIdPut>>, RolesByIdPutMutationVariables> = (props) => {
          const {id,data} = props ?? {};

          return  rolesByIdPut(id,data,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type RolesByIdPutMutationResult = NonNullable<Awaited<ReturnType<typeof rolesByIdPut>>>
    export type RolesByIdPutMutationBody = BodyType<UpdateRoleRequest>
    export type RolesByIdPutMutationError = ErrorType<unknown>
    export type RolesByIdPutMutationVariables = {id: string;data: BodyType<UpdateRoleRequest>}

    export const useRolesByIdPut = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof rolesByIdPut>>, TError,RolesByIdPutMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof rolesByIdPut>>,
        TError,
        RolesByIdPutMutationVariables,
        TContext
      > => {
      return useMutation(getRolesByIdPutMutationOptions(options), queryClient);
    }
    export const rolesByIdActivatePost = (
    id: string,
 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/roles/${id}/activate`, method: 'POST', signal
    },
      options);
    }




export const getRolesByIdActivatePostMutationKey = () => ['rolesByIdActivatePost'] as const;

export const getRolesByIdActivatePostMutationOptions = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof rolesByIdActivatePost>>, TError,RolesByIdActivatePostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
): UseMutationOptions<Awaited<ReturnType<typeof rolesByIdActivatePost>>, TError,RolesByIdActivatePostMutationVariables, TContext> => {

const mutationKey = getRolesByIdActivatePostMutationKey();
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof rolesByIdActivatePost>>, RolesByIdActivatePostMutationVariables> = (props) => {
          const {id} = props ?? {};

          return  rolesByIdActivatePost(id,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type RolesByIdActivatePostMutationResult = NonNullable<Awaited<ReturnType<typeof rolesByIdActivatePost>>>

    export type RolesByIdActivatePostMutationError = ErrorType<unknown>
    export type RolesByIdActivatePostMutationVariables = {id: string}

    export const useRolesByIdActivatePost = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof rolesByIdActivatePost>>, TError,RolesByIdActivatePostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof rolesByIdActivatePost>>,
        TError,
        RolesByIdActivatePostMutationVariables,
        TContext
      > => {
      return useMutation(getRolesByIdActivatePostMutationOptions(options), queryClient);
    }
    export const rolesByIdDeactivatePost = (
    id: string,
 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/roles/${id}/deactivate`, method: 'POST', signal
    },
      options);
    }




export const getRolesByIdDeactivatePostMutationKey = () => ['rolesByIdDeactivatePost'] as const;

export const getRolesByIdDeactivatePostMutationOptions = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof rolesByIdDeactivatePost>>, TError,RolesByIdDeactivatePostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
): UseMutationOptions<Awaited<ReturnType<typeof rolesByIdDeactivatePost>>, TError,RolesByIdDeactivatePostMutationVariables, TContext> => {

const mutationKey = getRolesByIdDeactivatePostMutationKey();
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof rolesByIdDeactivatePost>>, RolesByIdDeactivatePostMutationVariables> = (props) => {
          const {id} = props ?? {};

          return  rolesByIdDeactivatePost(id,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type RolesByIdDeactivatePostMutationResult = NonNullable<Awaited<ReturnType<typeof rolesByIdDeactivatePost>>>

    export type RolesByIdDeactivatePostMutationError = ErrorType<unknown>
    export type RolesByIdDeactivatePostMutationVariables = {id: string}

    export const useRolesByIdDeactivatePost = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof rolesByIdDeactivatePost>>, TError,RolesByIdDeactivatePostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof rolesByIdDeactivatePost>>,
        TError,
        RolesByIdDeactivatePostMutationVariables,
        TContext
      > => {
      return useMutation(getRolesByIdDeactivatePostMutationOptions(options), queryClient);
    }
