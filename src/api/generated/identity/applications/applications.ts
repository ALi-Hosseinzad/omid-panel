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
  ApplicationsGetParams,
  CreateApplicationRequest,
  UpdateApplicationRequest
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

export const applicationsGet = (
    params?: ApplicationsGetParams,
 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/applications`, method: 'GET',
        params, signal
    },
      options);
    }




export const getApplicationsGetQueryKey = (params?: ApplicationsGetParams,) => {
    return [
    `/api/v1/applications`, ...(params ? [params] : [])
    ] as const;
    }


export const getApplicationsGetQueryOptions = <TData = Awaited<ReturnType<typeof applicationsGet>>, TError = ErrorType<unknown>>(params?: ApplicationsGetParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof applicationsGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getApplicationsGetQueryKey(params);



    const queryFn: QueryFunction<Awaited<ReturnType<typeof applicationsGet>>> = ({ signal }) => applicationsGet(params, requestOptions, signal);





   return  { queryKey, queryFn, ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof applicationsGet>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type ApplicationsGetQueryResult = NonNullable<Awaited<ReturnType<typeof applicationsGet>>>
export type ApplicationsGetQueryError = ErrorType<unknown>


export function useApplicationsGet<TData = Awaited<ReturnType<typeof applicationsGet>>, TError = ErrorType<unknown>>(
 params: undefined |  ApplicationsGetParams, options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof applicationsGet>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof applicationsGet>>,
          TError,
          Awaited<ReturnType<typeof applicationsGet>>
        > , 'initialData'
      >, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useApplicationsGet<TData = Awaited<ReturnType<typeof applicationsGet>>, TError = ErrorType<unknown>>(
 params?: ApplicationsGetParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof applicationsGet>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof applicationsGet>>,
          TError,
          Awaited<ReturnType<typeof applicationsGet>>
        > , 'initialData'
      >, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useApplicationsGet<TData = Awaited<ReturnType<typeof applicationsGet>>, TError = ErrorType<unknown>>(
 params?: ApplicationsGetParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof applicationsGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useApplicationsGet<TData = Awaited<ReturnType<typeof applicationsGet>>, TError = ErrorType<unknown>>(
 params?: ApplicationsGetParams, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof applicationsGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getApplicationsGetQueryOptions(params,options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return withQueryKey(query, queryOptions.queryKey);
}






export const applicationsPost = (
    createApplicationRequest: BodyType<CreateApplicationRequest>,
 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/applications`, method: 'POST',
      headers: {'Content-Type': 'application/json-patch+json', },
      data: createApplicationRequest, signal
    },
      options);
    }




export const getApplicationsPostMutationKey = () => ['applicationsPost'] as const;

export const getApplicationsPostMutationOptions = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof applicationsPost>>, TError,ApplicationsPostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
): UseMutationOptions<Awaited<ReturnType<typeof applicationsPost>>, TError,ApplicationsPostMutationVariables, TContext> => {

const mutationKey = getApplicationsPostMutationKey();
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof applicationsPost>>, ApplicationsPostMutationVariables> = (props) => {
          const {data} = props ?? {};

          return  applicationsPost(data,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type ApplicationsPostMutationResult = NonNullable<Awaited<ReturnType<typeof applicationsPost>>>
    export type ApplicationsPostMutationBody = BodyType<CreateApplicationRequest>
    export type ApplicationsPostMutationError = ErrorType<unknown>
    export type ApplicationsPostMutationVariables = {data: BodyType<CreateApplicationRequest>}

    export const useApplicationsPost = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof applicationsPost>>, TError,ApplicationsPostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof applicationsPost>>,
        TError,
        ApplicationsPostMutationVariables,
        TContext
      > => {
      return useMutation(getApplicationsPostMutationOptions(options), queryClient);
    }
    export const applicationsByIdGet = (
    id: string,
 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/applications/${id}`, method: 'GET', signal
    },
      options);
    }




export const getApplicationsByIdGetQueryKey = (id: string,) => {
    return [
    `/api/v1/applications/${id}`
    ] as const;
    }


export const getApplicationsByIdGetQueryOptions = <TData = Awaited<ReturnType<typeof applicationsByIdGet>>, TError = ErrorType<unknown>>(id: string, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof applicationsByIdGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getApplicationsByIdGetQueryKey(id);



    const queryFn: QueryFunction<Awaited<ReturnType<typeof applicationsByIdGet>>> = ({ signal }) => applicationsByIdGet(id, requestOptions, signal);





   return  { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof applicationsByIdGet>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type ApplicationsByIdGetQueryResult = NonNullable<Awaited<ReturnType<typeof applicationsByIdGet>>>
export type ApplicationsByIdGetQueryError = ErrorType<unknown>


export function useApplicationsByIdGet<TData = Awaited<ReturnType<typeof applicationsByIdGet>>, TError = ErrorType<unknown>>(
 id: string, options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof applicationsByIdGet>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof applicationsByIdGet>>,
          TError,
          Awaited<ReturnType<typeof applicationsByIdGet>>
        > , 'initialData'
      >, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useApplicationsByIdGet<TData = Awaited<ReturnType<typeof applicationsByIdGet>>, TError = ErrorType<unknown>>(
 id: string, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof applicationsByIdGet>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof applicationsByIdGet>>,
          TError,
          Awaited<ReturnType<typeof applicationsByIdGet>>
        > , 'initialData'
      >, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useApplicationsByIdGet<TData = Awaited<ReturnType<typeof applicationsByIdGet>>, TError = ErrorType<unknown>>(
 id: string, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof applicationsByIdGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useApplicationsByIdGet<TData = Awaited<ReturnType<typeof applicationsByIdGet>>, TError = ErrorType<unknown>>(
 id: string, options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof applicationsByIdGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getApplicationsByIdGetQueryOptions(id,options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return withQueryKey(query, queryOptions.queryKey);
}






export const applicationsByIdPut = (
    id: string,
    updateApplicationRequest: BodyType<UpdateApplicationRequest>,
 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/applications/${id}`, method: 'PUT',
      headers: {'Content-Type': 'application/json-patch+json', },
      data: updateApplicationRequest, signal
    },
      options);
    }




export const getApplicationsByIdPutMutationKey = () => ['applicationsByIdPut'] as const;

export const getApplicationsByIdPutMutationOptions = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof applicationsByIdPut>>, TError,ApplicationsByIdPutMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
): UseMutationOptions<Awaited<ReturnType<typeof applicationsByIdPut>>, TError,ApplicationsByIdPutMutationVariables, TContext> => {

const mutationKey = getApplicationsByIdPutMutationKey();
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof applicationsByIdPut>>, ApplicationsByIdPutMutationVariables> = (props) => {
          const {id,data} = props ?? {};

          return  applicationsByIdPut(id,data,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type ApplicationsByIdPutMutationResult = NonNullable<Awaited<ReturnType<typeof applicationsByIdPut>>>
    export type ApplicationsByIdPutMutationBody = BodyType<UpdateApplicationRequest>
    export type ApplicationsByIdPutMutationError = ErrorType<unknown>
    export type ApplicationsByIdPutMutationVariables = {id: string;data: BodyType<UpdateApplicationRequest>}

    export const useApplicationsByIdPut = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof applicationsByIdPut>>, TError,ApplicationsByIdPutMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof applicationsByIdPut>>,
        TError,
        ApplicationsByIdPutMutationVariables,
        TContext
      > => {
      return useMutation(getApplicationsByIdPutMutationOptions(options), queryClient);
    }
    export const applicationsByIdActivatePost = (
    id: string,
 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/applications/${id}/activate`, method: 'POST', signal
    },
      options);
    }




export const getApplicationsByIdActivatePostMutationKey = () => ['applicationsByIdActivatePost'] as const;

export const getApplicationsByIdActivatePostMutationOptions = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof applicationsByIdActivatePost>>, TError,ApplicationsByIdActivatePostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
): UseMutationOptions<Awaited<ReturnType<typeof applicationsByIdActivatePost>>, TError,ApplicationsByIdActivatePostMutationVariables, TContext> => {

const mutationKey = getApplicationsByIdActivatePostMutationKey();
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof applicationsByIdActivatePost>>, ApplicationsByIdActivatePostMutationVariables> = (props) => {
          const {id} = props ?? {};

          return  applicationsByIdActivatePost(id,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type ApplicationsByIdActivatePostMutationResult = NonNullable<Awaited<ReturnType<typeof applicationsByIdActivatePost>>>

    export type ApplicationsByIdActivatePostMutationError = ErrorType<unknown>
    export type ApplicationsByIdActivatePostMutationVariables = {id: string}

    export const useApplicationsByIdActivatePost = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof applicationsByIdActivatePost>>, TError,ApplicationsByIdActivatePostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof applicationsByIdActivatePost>>,
        TError,
        ApplicationsByIdActivatePostMutationVariables,
        TContext
      > => {
      return useMutation(getApplicationsByIdActivatePostMutationOptions(options), queryClient);
    }
    export const applicationsByIdDeactivatePost = (
    id: string,
 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/applications/${id}/deactivate`, method: 'POST', signal
    },
      options);
    }




export const getApplicationsByIdDeactivatePostMutationKey = () => ['applicationsByIdDeactivatePost'] as const;

export const getApplicationsByIdDeactivatePostMutationOptions = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof applicationsByIdDeactivatePost>>, TError,ApplicationsByIdDeactivatePostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
): UseMutationOptions<Awaited<ReturnType<typeof applicationsByIdDeactivatePost>>, TError,ApplicationsByIdDeactivatePostMutationVariables, TContext> => {

const mutationKey = getApplicationsByIdDeactivatePostMutationKey();
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof applicationsByIdDeactivatePost>>, ApplicationsByIdDeactivatePostMutationVariables> = (props) => {
          const {id} = props ?? {};

          return  applicationsByIdDeactivatePost(id,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type ApplicationsByIdDeactivatePostMutationResult = NonNullable<Awaited<ReturnType<typeof applicationsByIdDeactivatePost>>>

    export type ApplicationsByIdDeactivatePostMutationError = ErrorType<unknown>
    export type ApplicationsByIdDeactivatePostMutationVariables = {id: string}

    export const useApplicationsByIdDeactivatePost = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof applicationsByIdDeactivatePost>>, TError,ApplicationsByIdDeactivatePostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof applicationsByIdDeactivatePost>>,
        TError,
        ApplicationsByIdDeactivatePostMutationVariables,
        TContext
      > => {
      return useMutation(getApplicationsByIdDeactivatePostMutationOptions(options), queryClient);
    }
