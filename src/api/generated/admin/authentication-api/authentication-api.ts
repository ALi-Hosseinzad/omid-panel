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
  CaptchaResponse,
  ChangeMyPasswordRequest,
  LoginChangePasswordRequest,
  LoginOtpRequest,
  LoginRequest,
  ResendLoginOtpRequest,
  StepUpRequest
} from '../adminApi.schemas';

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

export const authenticationCaptchaGet = (

 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<CaptchaResponse>(
      {url: `/api/v1/authentication/captcha`, method: 'GET', signal
    },
      options);
    }




export const getAuthenticationCaptchaGetQueryKey = () => {
    return [
    `/api/v1/authentication/captcha`
    ] as const;
    }


export const getAuthenticationCaptchaGetQueryOptions = <TData = Awaited<ReturnType<typeof authenticationCaptchaGet>>, TError = ErrorType<unknown>>( options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof authenticationCaptchaGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getAuthenticationCaptchaGetQueryKey();



    const queryFn: QueryFunction<Awaited<ReturnType<typeof authenticationCaptchaGet>>> = ({ signal }) => authenticationCaptchaGet(requestOptions, signal);





   return  { queryKey, queryFn, ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof authenticationCaptchaGet>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type AuthenticationCaptchaGetQueryResult = NonNullable<Awaited<ReturnType<typeof authenticationCaptchaGet>>>
export type AuthenticationCaptchaGetQueryError = ErrorType<unknown>


export function useAuthenticationCaptchaGet<TData = Awaited<ReturnType<typeof authenticationCaptchaGet>>, TError = ErrorType<unknown>>(
  options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof authenticationCaptchaGet>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof authenticationCaptchaGet>>,
          TError,
          Awaited<ReturnType<typeof authenticationCaptchaGet>>
        > , 'initialData'
      >, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useAuthenticationCaptchaGet<TData = Awaited<ReturnType<typeof authenticationCaptchaGet>>, TError = ErrorType<unknown>>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof authenticationCaptchaGet>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof authenticationCaptchaGet>>,
          TError,
          Awaited<ReturnType<typeof authenticationCaptchaGet>>
        > , 'initialData'
      >, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useAuthenticationCaptchaGet<TData = Awaited<ReturnType<typeof authenticationCaptchaGet>>, TError = ErrorType<unknown>>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof authenticationCaptchaGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useAuthenticationCaptchaGet<TData = Awaited<ReturnType<typeof authenticationCaptchaGet>>, TError = ErrorType<unknown>>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof authenticationCaptchaGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getAuthenticationCaptchaGetQueryOptions(options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return withQueryKey(query, queryOptions.queryKey);
}






export const authenticationLoginPost = (
    loginRequest: BodyType<LoginRequest>,
 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/authentication/login`, method: 'POST',
      headers: {'Content-Type': 'application/json', },
      data: loginRequest, signal
    },
      options);
    }




export const getAuthenticationLoginPostMutationKey = () => ['authenticationLoginPost'] as const;

export const getAuthenticationLoginPostMutationOptions = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof authenticationLoginPost>>, TError,AuthenticationLoginPostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
): UseMutationOptions<Awaited<ReturnType<typeof authenticationLoginPost>>, TError,AuthenticationLoginPostMutationVariables, TContext> => {

const mutationKey = getAuthenticationLoginPostMutationKey();
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof authenticationLoginPost>>, AuthenticationLoginPostMutationVariables> = (props) => {
          const {data} = props ?? {};

          return  authenticationLoginPost(data,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type AuthenticationLoginPostMutationResult = NonNullable<Awaited<ReturnType<typeof authenticationLoginPost>>>
    export type AuthenticationLoginPostMutationBody = BodyType<LoginRequest>
    export type AuthenticationLoginPostMutationError = ErrorType<unknown>
    export type AuthenticationLoginPostMutationVariables = {data: BodyType<LoginRequest>}

    export const useAuthenticationLoginPost = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof authenticationLoginPost>>, TError,AuthenticationLoginPostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof authenticationLoginPost>>,
        TError,
        AuthenticationLoginPostMutationVariables,
        TContext
      > => {
      return useMutation(getAuthenticationLoginPostMutationOptions(options), queryClient);
    }
    export const authenticationLoginChangePasswordPost = (
    loginChangePasswordRequest: BodyType<LoginChangePasswordRequest>,
 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/authentication/login/change-password`, method: 'POST',
      headers: {'Content-Type': 'application/json', },
      data: loginChangePasswordRequest, signal
    },
      options);
    }




export const getAuthenticationLoginChangePasswordPostMutationKey = () => ['authenticationLoginChangePasswordPost'] as const;

export const getAuthenticationLoginChangePasswordPostMutationOptions = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof authenticationLoginChangePasswordPost>>, TError,AuthenticationLoginChangePasswordPostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
): UseMutationOptions<Awaited<ReturnType<typeof authenticationLoginChangePasswordPost>>, TError,AuthenticationLoginChangePasswordPostMutationVariables, TContext> => {

const mutationKey = getAuthenticationLoginChangePasswordPostMutationKey();
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof authenticationLoginChangePasswordPost>>, AuthenticationLoginChangePasswordPostMutationVariables> = (props) => {
          const {data} = props ?? {};

          return  authenticationLoginChangePasswordPost(data,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type AuthenticationLoginChangePasswordPostMutationResult = NonNullable<Awaited<ReturnType<typeof authenticationLoginChangePasswordPost>>>
    export type AuthenticationLoginChangePasswordPostMutationBody = BodyType<LoginChangePasswordRequest>
    export type AuthenticationLoginChangePasswordPostMutationError = ErrorType<unknown>
    export type AuthenticationLoginChangePasswordPostMutationVariables = {data: BodyType<LoginChangePasswordRequest>}

    export const useAuthenticationLoginChangePasswordPost = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof authenticationLoginChangePasswordPost>>, TError,AuthenticationLoginChangePasswordPostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof authenticationLoginChangePasswordPost>>,
        TError,
        AuthenticationLoginChangePasswordPostMutationVariables,
        TContext
      > => {
      return useMutation(getAuthenticationLoginChangePasswordPostMutationOptions(options), queryClient);
    }
    export const authenticationLoginOtpPost = (
    loginOtpRequest: BodyType<LoginOtpRequest>,
 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/authentication/login/otp`, method: 'POST',
      headers: {'Content-Type': 'application/json', },
      data: loginOtpRequest, signal
    },
      options);
    }




export const getAuthenticationLoginOtpPostMutationKey = () => ['authenticationLoginOtpPost'] as const;

export const getAuthenticationLoginOtpPostMutationOptions = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof authenticationLoginOtpPost>>, TError,AuthenticationLoginOtpPostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
): UseMutationOptions<Awaited<ReturnType<typeof authenticationLoginOtpPost>>, TError,AuthenticationLoginOtpPostMutationVariables, TContext> => {

const mutationKey = getAuthenticationLoginOtpPostMutationKey();
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof authenticationLoginOtpPost>>, AuthenticationLoginOtpPostMutationVariables> = (props) => {
          const {data} = props ?? {};

          return  authenticationLoginOtpPost(data,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type AuthenticationLoginOtpPostMutationResult = NonNullable<Awaited<ReturnType<typeof authenticationLoginOtpPost>>>
    export type AuthenticationLoginOtpPostMutationBody = BodyType<LoginOtpRequest>
    export type AuthenticationLoginOtpPostMutationError = ErrorType<unknown>
    export type AuthenticationLoginOtpPostMutationVariables = {data: BodyType<LoginOtpRequest>}

    export const useAuthenticationLoginOtpPost = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof authenticationLoginOtpPost>>, TError,AuthenticationLoginOtpPostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof authenticationLoginOtpPost>>,
        TError,
        AuthenticationLoginOtpPostMutationVariables,
        TContext
      > => {
      return useMutation(getAuthenticationLoginOtpPostMutationOptions(options), queryClient);
    }
    export const authenticationLoginOtpResendPost = (
    resendLoginOtpRequest: BodyType<ResendLoginOtpRequest>,
 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/authentication/login/otp/resend`, method: 'POST',
      headers: {'Content-Type': 'application/json', },
      data: resendLoginOtpRequest, signal
    },
      options);
    }




export const getAuthenticationLoginOtpResendPostMutationKey = () => ['authenticationLoginOtpResendPost'] as const;

export const getAuthenticationLoginOtpResendPostMutationOptions = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof authenticationLoginOtpResendPost>>, TError,AuthenticationLoginOtpResendPostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
): UseMutationOptions<Awaited<ReturnType<typeof authenticationLoginOtpResendPost>>, TError,AuthenticationLoginOtpResendPostMutationVariables, TContext> => {

const mutationKey = getAuthenticationLoginOtpResendPostMutationKey();
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof authenticationLoginOtpResendPost>>, AuthenticationLoginOtpResendPostMutationVariables> = (props) => {
          const {data} = props ?? {};

          return  authenticationLoginOtpResendPost(data,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type AuthenticationLoginOtpResendPostMutationResult = NonNullable<Awaited<ReturnType<typeof authenticationLoginOtpResendPost>>>
    export type AuthenticationLoginOtpResendPostMutationBody = BodyType<ResendLoginOtpRequest>
    export type AuthenticationLoginOtpResendPostMutationError = ErrorType<unknown>
    export type AuthenticationLoginOtpResendPostMutationVariables = {data: BodyType<ResendLoginOtpRequest>}

    export const useAuthenticationLoginOtpResendPost = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof authenticationLoginOtpResendPost>>, TError,AuthenticationLoginOtpResendPostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof authenticationLoginOtpResendPost>>,
        TError,
        AuthenticationLoginOtpResendPostMutationVariables,
        TContext
      > => {
      return useMutation(getAuthenticationLoginOtpResendPostMutationOptions(options), queryClient);
    }
    export const authenticationLogoutPost = (

 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/authentication/logout`, method: 'POST', signal
    },
      options);
    }




export const getAuthenticationLogoutPostMutationKey = () => ['authenticationLogoutPost'] as const;

export const getAuthenticationLogoutPostMutationOptions = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof authenticationLogoutPost>>, TError,void, TContext>, request?: SecondParameter<typeof apiClient>}
): UseMutationOptions<Awaited<ReturnType<typeof authenticationLogoutPost>>, TError,void, TContext> => {

const mutationKey = getAuthenticationLogoutPostMutationKey();
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof authenticationLogoutPost>>, void> = () => {


          return  authenticationLogoutPost(requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type AuthenticationLogoutPostMutationResult = NonNullable<Awaited<ReturnType<typeof authenticationLogoutPost>>>

    export type AuthenticationLogoutPostMutationError = ErrorType<unknown>


    export const useAuthenticationLogoutPost = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof authenticationLogoutPost>>, TError,void, TContext>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof authenticationLogoutPost>>,
        TError,
        void,
        TContext
      > => {
      return useMutation(getAuthenticationLogoutPostMutationOptions(options), queryClient);
    }
    export const authenticationMyPasswordPost = (
    changeMyPasswordRequest: BodyType<ChangeMyPasswordRequest>,
 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/authentication/my-password`, method: 'POST',
      headers: {'Content-Type': 'application/json', },
      data: changeMyPasswordRequest, signal
    },
      options);
    }




export const getAuthenticationMyPasswordPostMutationKey = () => ['authenticationMyPasswordPost'] as const;

export const getAuthenticationMyPasswordPostMutationOptions = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof authenticationMyPasswordPost>>, TError,AuthenticationMyPasswordPostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
): UseMutationOptions<Awaited<ReturnType<typeof authenticationMyPasswordPost>>, TError,AuthenticationMyPasswordPostMutationVariables, TContext> => {

const mutationKey = getAuthenticationMyPasswordPostMutationKey();
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof authenticationMyPasswordPost>>, AuthenticationMyPasswordPostMutationVariables> = (props) => {
          const {data} = props ?? {};

          return  authenticationMyPasswordPost(data,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type AuthenticationMyPasswordPostMutationResult = NonNullable<Awaited<ReturnType<typeof authenticationMyPasswordPost>>>
    export type AuthenticationMyPasswordPostMutationBody = BodyType<ChangeMyPasswordRequest>
    export type AuthenticationMyPasswordPostMutationError = ErrorType<unknown>
    export type AuthenticationMyPasswordPostMutationVariables = {data: BodyType<ChangeMyPasswordRequest>}

    export const useAuthenticationMyPasswordPost = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof authenticationMyPasswordPost>>, TError,AuthenticationMyPasswordPostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof authenticationMyPasswordPost>>,
        TError,
        AuthenticationMyPasswordPostMutationVariables,
        TContext
      > => {
      return useMutation(getAuthenticationMyPasswordPostMutationOptions(options), queryClient);
    }
    export const authenticationStepUpPost = (
    stepUpRequest: BodyType<StepUpRequest>,
 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/api/v1/authentication/step-up`, method: 'POST',
      headers: {'Content-Type': 'application/json', },
      data: stepUpRequest, signal
    },
      options);
    }




export const getAuthenticationStepUpPostMutationKey = () => ['authenticationStepUpPost'] as const;

export const getAuthenticationStepUpPostMutationOptions = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof authenticationStepUpPost>>, TError,AuthenticationStepUpPostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
): UseMutationOptions<Awaited<ReturnType<typeof authenticationStepUpPost>>, TError,AuthenticationStepUpPostMutationVariables, TContext> => {

const mutationKey = getAuthenticationStepUpPostMutationKey();
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};




      const mutationFn: MutationFunction<Awaited<ReturnType<typeof authenticationStepUpPost>>, AuthenticationStepUpPostMutationVariables> = (props) => {
          const {data} = props ?? {};

          return  authenticationStepUpPost(data,requestOptions)
        }






  return  { mutationFn, ...mutationOptions }}

    export type AuthenticationStepUpPostMutationResult = NonNullable<Awaited<ReturnType<typeof authenticationStepUpPost>>>
    export type AuthenticationStepUpPostMutationBody = BodyType<StepUpRequest>
    export type AuthenticationStepUpPostMutationError = ErrorType<unknown>
    export type AuthenticationStepUpPostMutationVariables = {data: BodyType<StepUpRequest>}

    export const useAuthenticationStepUpPost = <TError = ErrorType<unknown>,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof authenticationStepUpPost>>, TError,AuthenticationStepUpPostMutationVariables, TContext>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient): UseMutationResult<
        Awaited<ReturnType<typeof authenticationStepUpPost>>,
        TError,
        AuthenticationStepUpPostMutationVariables,
        TContext
      > => {
      return useMutation(getAuthenticationStepUpPostMutationOptions(options), queryClient);
    }
    export const authenticationMainMenuGet = (

 options?: SecondParameter<typeof apiClient>,signal?: AbortSignal
) => {


      return apiClient<void>(
      {url: `/identity/Authentication/MainMenu`, method: 'GET', signal
    },
      options);
    }




export const getAuthenticationMainMenuGetQueryKey = () => {
    return [
    `/identity/Authentication/MainMenu`
    ] as const;
    }


export const getAuthenticationMainMenuGetQueryOptions = <TData = Awaited<ReturnType<typeof authenticationMainMenuGet>>, TError = ErrorType<unknown>>( options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof authenticationMainMenuGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getAuthenticationMainMenuGetQueryKey();



    const queryFn: QueryFunction<Awaited<ReturnType<typeof authenticationMainMenuGet>>> = ({ signal }) => authenticationMainMenuGet(requestOptions, signal);





   return  { queryKey, queryFn, ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof authenticationMainMenuGet>>, TError, TData> & { queryKey: DataTag<QueryKey, TData, TError> }
}

export type AuthenticationMainMenuGetQueryResult = NonNullable<Awaited<ReturnType<typeof authenticationMainMenuGet>>>
export type AuthenticationMainMenuGetQueryError = ErrorType<unknown>


export function useAuthenticationMainMenuGet<TData = Awaited<ReturnType<typeof authenticationMainMenuGet>>, TError = ErrorType<unknown>>(
  options: { query:Partial<UseQueryOptions<Awaited<ReturnType<typeof authenticationMainMenuGet>>, TError, TData>> & Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof authenticationMainMenuGet>>,
          TError,
          Awaited<ReturnType<typeof authenticationMainMenuGet>>
        > , 'initialData'
      >, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useAuthenticationMainMenuGet<TData = Awaited<ReturnType<typeof authenticationMainMenuGet>>, TError = ErrorType<unknown>>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof authenticationMainMenuGet>>, TError, TData>> & Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof authenticationMainMenuGet>>,
          TError,
          Awaited<ReturnType<typeof authenticationMainMenuGet>>
        > , 'initialData'
      >, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useAuthenticationMainMenuGet<TData = Awaited<ReturnType<typeof authenticationMainMenuGet>>, TError = ErrorType<unknown>>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof authenticationMainMenuGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
  ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> }
export function useAuthenticationMainMenuGet<TData = Awaited<ReturnType<typeof authenticationMainMenuGet>>, TError = ErrorType<unknown>>(
  options?: { query?:Partial<UseQueryOptions<Awaited<ReturnType<typeof authenticationMainMenuGet>>, TError, TData>>, request?: SecondParameter<typeof apiClient>}
 , queryClient?: QueryClient
 ):  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {

  const queryOptions = getAuthenticationMainMenuGetQueryOptions(options)

  const query = useQuery(queryOptions, queryClient) as  UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };

  return withQueryKey(query, queryOptions.queryKey);
}






