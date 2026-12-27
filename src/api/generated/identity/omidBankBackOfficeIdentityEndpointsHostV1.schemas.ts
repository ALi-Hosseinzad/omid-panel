/**
 * تولید خودکار با Orval از روی OpenAPI — دستی ویرایش نشود (npm run api:generate)
 */
export interface CurrentUserModel {
  /** @pattern ^-?(?:0|[1-9]\d*)$ */
  id?: number | string;
  userName: string;
  tosanToken?: string;
  nationalCode: string;
  /** @nullable */
  birthDate: string | null;
  /**
     * @nullable
     * @pattern ^-?(?:0|[1-9]\d*)$
     */
  bankCustomerNumber?: number | string | null;
}

export type AppEnum = number;

export type DeviceTypeEnum = number;

export type LanguageTypeEnum = number;

export interface RequestInfo {
  token?: string;
  apiKey?: string;
  version?: string;
  ip?: string;
  mobileNumber?: string;
  deviceInfo?: string;
  userAgent?: string;
  userTokenId?: string;
  appId?: AppEnum;
  deviceTypeId?: DeviceTypeEnum;
  requestTime?: string;
  requestUrl?: string;
  language?: LanguageTypeEnum;
  /**
     * @nullable
     * @pattern ^-?(?:0|[1-9]\d*)$
     */
  serviceStatus?: number | string | null;
  responseModel?: unknown;
  /** @nullable */
  apiKeyInternal?: string | null;
  /** @nullable */
  nationalCode?: string | null;
  /** @nullable */
  accessToken?: string | null;
}

export interface AccessReviewDecisionRequest {
  id?: string;
  panelUserId?: string;
  roleId?: string;
  currentUser?: null | CurrentUserModel;
  requestInfo?: RequestInfo;
  isLogin?: boolean;
}

export interface ChangeMyPasswordRequest {
  currentPassword?: string;
  newPassword?: string;
  currentUser?: null | CurrentUserModel;
  requestInfo?: RequestInfo;
  isLogin?: boolean;
}

export interface ChangePanelUserRolesRequest {
  id?: string;
  roleIds?: string[];
  /** @nullable */
  companyId?: string | null;
  /** @nullable */
  validUntil?: string | null;
  currentUser?: null | CurrentUserModel;
  requestInfo?: RequestInfo;
  isLogin?: boolean;
}

export interface CreateApplicationRequest {
  applicationName?: string;
  title?: string;
  currentUser?: null | CurrentUserModel;
  requestInfo?: RequestInfo;
  isLogin?: boolean;
}

export interface CreateBranchRequest {
  code?: string;
  title?: string;
  currentUser?: null | CurrentUserModel;
  requestInfo?: RequestInfo;
  isLogin?: boolean;
}

export interface CreatePanelUserRequest {
  userName?: string;
  /** @nullable */
  fullName?: string | null;
  nationalCode?: string;
  mobileNumber?: string;
  /** @nullable */
  email?: string | null;
  /** @nullable */
  userCode?: string | null;
  /** @nullable */
  branchCode?: string | null;
  /** @nullable */
  branchName?: string | null;
  /** @nullable */
  companyId?: string | null;
  roleIds?: string[];
  /** @nullable */
  applicationId?: string | null;
  /** @nullable */
  password?: string | null;
  currentUser?: null | CurrentUserModel;
  requestInfo?: RequestInfo;
  isLogin?: boolean;
}

export interface CreatePermissionRequest {
  /** @nullable */
  key?: string | null;
  title?: string;
  /** @nullable */
  enTitle?: string | null;
  /** @nullable */
  url?: string | null;
  /** @nullable */
  iconName?: string | null;
  /** @nullable */
  parentId?: string | null;
  /** @nullable */
  description?: string | null;
  isInternal?: boolean;
  isActive?: boolean;
  currentUser?: null | CurrentUserModel;
  requestInfo?: RequestInfo;
  isLogin?: boolean;
}

export type ERoleKind = number;

export type ERoleScope = number;

export interface CreateRoleRequest {
  kind?: ERoleKind;
  persianTitle?: string;
  /** @nullable */
  title?: string | null;
  /** @nullable */
  description?: string | null;
  scope?: ERoleScope;
  isActive?: boolean;
  permissionIds?: string[];
  userNames?: string[];
  /** @nullable */
  membersValidUntil?: string | null;
  currentUser?: null | CurrentUserModel;
  requestInfo?: RequestInfo;
  isLogin?: boolean;
}

export type EAccessReviewStatus = number;

export type ESecurityEventType = number;

export interface LoginChangePasswordRequest {
  otpTracker?: string;
  newPassword?: string;
  currentUser?: null | CurrentUserModel;
  requestInfo?: RequestInfo;
  isLogin?: boolean;
}

export interface LoginOtpRequest {
  otpTracker?: string;
  code?: string;
  currentUser?: null | CurrentUserModel;
  requestInfo?: RequestInfo;
  isLogin?: boolean;
}

export interface LoginRequest {
  userName?: string;
  password?: string;
  captchaToken?: string;
  captchaValue?: string;
  currentUser?: null | CurrentUserModel;
  requestInfo?: RequestInfo;
  isLogin?: boolean;
}

export interface OpenAccessReviewRequest {
  title?: string;
  /** @pattern ^-?(?:0|[1-9]\d*)$ */
  durationDays?: number | string;
  currentUser?: null | CurrentUserModel;
  requestInfo?: RequestInfo;
  isLogin?: boolean;
}

export interface ResendLoginOtpRequest {
  otpTracker?: string;
  currentUser?: null | CurrentUserModel;
  requestInfo?: RequestInfo;
  isLogin?: boolean;
}

export interface ResetPanelUserPasswordRequest {
  id?: string;
  /** @nullable */
  newPassword?: string | null;
  currentUser?: null | CurrentUserModel;
  requestInfo?: RequestInfo;
  isLogin?: boolean;
}

export interface StepUpRequest {
  password?: string;
  currentUser?: null | CurrentUserModel;
  requestInfo?: RequestInfo;
  isLogin?: boolean;
}

export interface UpdateApplicationRequest {
  id?: string;
  title?: string;
  currentUser?: null | CurrentUserModel;
  requestInfo?: RequestInfo;
  isLogin?: boolean;
}

export interface UpdateBranchRequest {
  id?: string;
  title?: string;
  currentUser?: null | CurrentUserModel;
  requestInfo?: RequestInfo;
  isLogin?: boolean;
}

export interface UpdatePanelUserRequest {
  id?: string;
  /** @nullable */
  userName?: string | null;
  /** @nullable */
  fullName?: string | null;
  nationalCode?: string;
  mobileNumber?: string;
  /** @nullable */
  email?: string | null;
  /** @nullable */
  userCode?: string | null;
  /** @nullable */
  branchCode?: string | null;
  /** @nullable */
  branchName?: string | null;
  /** @nullable */
  applicationId?: string | null;
  currentUser?: null | CurrentUserModel;
  requestInfo?: RequestInfo;
  isLogin?: boolean;
}

export interface UpdatePermissionRequest {
  id?: string;
  /** @nullable */
  key?: string | null;
  title?: string;
  /** @nullable */
  enTitle?: string | null;
  /** @nullable */
  url?: string | null;
  /** @nullable */
  iconName?: string | null;
  /** @nullable */
  parentId?: string | null;
  /** @nullable */
  description?: string | null;
  currentUser?: null | CurrentUserModel;
  requestInfo?: RequestInfo;
  isLogin?: boolean;
}

export interface UpdateRoleRequest {
  id?: string;
  persianTitle?: string;
  /** @nullable */
  title?: string | null;
  /** @nullable */
  description?: string | null;
  isActive?: boolean;
  permissionIds?: string[];
  userNames?: string[];
  /** @nullable */
  membersValidUntil?: string | null;
  currentUser?: null | CurrentUserModel;
  requestInfo?: RequestInfo;
  isLogin?: boolean;
}

export type SecurityEventsGetParams = {
  Type?: ESecurityEventType;
  Success?: boolean;
  PanelUserId?: string;
  From?: string;
  To?: string;
  Term?: string;
  /** @pattern ^-?(?:0|[1-9]\d*)$ */
  Page?: number | string;
  /** @pattern ^-?(?:0|[1-9]\d*)$ */
  PageSize?: number | string;
  /** @pattern ^-?(?:0|[1-9]\d*)$ */
  'CurrentUser.Id'?: number | string;
  'CurrentUser.UserName'?: string;
  'CurrentUser.TosanToken'?: string;
  'CurrentUser.NationalCode'?: string;
  'CurrentUser.BirthDate'?: string;
  /** @pattern ^-?(?:0|[1-9]\d*)$ */
  'CurrentUser.BankCustomerNumber'?: number | string;
  'RequestInfo.Token'?: string;
  'RequestInfo.APIKey'?: string;
  'RequestInfo.Version'?: string;
  'RequestInfo.IP'?: string;
  'RequestInfo.MobileNumber'?: string;
  'RequestInfo.DeviceInfo'?: string;
  'RequestInfo.UserAgent'?: string;
  'RequestInfo.UserTokenId'?: string;
  'RequestInfo.AppId'?: AppEnum;
  'RequestInfo.DeviceTypeId'?: DeviceTypeEnum;
  'RequestInfo.RequestTime'?: string;
  'RequestInfo.RequestUrl'?: string;
  'RequestInfo.Language'?: LanguageTypeEnum;
  /** @pattern ^-?(?:0|[1-9]\d*)$ */
  'RequestInfo.ServiceStatus'?: number | string;
  'RequestInfo.ResponseModel'?: unknown;
  'RequestInfo.ApiKeyInternal'?: string;
  'RequestInfo.NationalCode'?: string;
  'RequestInfo.AccessToken'?: string;
  IsLogin?: boolean;
};

export type RolesGetParams = {
  Kind?: ERoleKind;
  Term?: string;
  /** @pattern ^-?(?:0|[1-9]\d*)$ */
  Page?: number | string;
  /** @pattern ^-?(?:0|[1-9]\d*)$ */
  PageSize?: number | string;
  /** @pattern ^-?(?:0|[1-9]\d*)$ */
  'CurrentUser.Id'?: number | string;
  'CurrentUser.UserName'?: string;
  'CurrentUser.TosanToken'?: string;
  'CurrentUser.NationalCode'?: string;
  'CurrentUser.BirthDate'?: string;
  /** @pattern ^-?(?:0|[1-9]\d*)$ */
  'CurrentUser.BankCustomerNumber'?: number | string;
  'RequestInfo.Token'?: string;
  'RequestInfo.APIKey'?: string;
  'RequestInfo.Version'?: string;
  'RequestInfo.IP'?: string;
  'RequestInfo.MobileNumber'?: string;
  'RequestInfo.DeviceInfo'?: string;
  'RequestInfo.UserAgent'?: string;
  'RequestInfo.UserTokenId'?: string;
  'RequestInfo.AppId'?: AppEnum;
  'RequestInfo.DeviceTypeId'?: DeviceTypeEnum;
  'RequestInfo.RequestTime'?: string;
  'RequestInfo.RequestUrl'?: string;
  'RequestInfo.Language'?: LanguageTypeEnum;
  /** @pattern ^-?(?:0|[1-9]\d*)$ */
  'RequestInfo.ServiceStatus'?: number | string;
  'RequestInfo.ResponseModel'?: unknown;
  'RequestInfo.ApiKeyInternal'?: string;
  'RequestInfo.NationalCode'?: string;
  'RequestInfo.AccessToken'?: string;
  IsLogin?: boolean;
};

export type PermissionsGetParams = {
  Term?: string;
  /** @pattern ^-?(?:0|[1-9]\d*)$ */
  Page?: number | string;
  /** @pattern ^-?(?:0|[1-9]\d*)$ */
  PageSize?: number | string;
  /** @pattern ^-?(?:0|[1-9]\d*)$ */
  'CurrentUser.Id'?: number | string;
  'CurrentUser.UserName'?: string;
  'CurrentUser.TosanToken'?: string;
  'CurrentUser.NationalCode'?: string;
  'CurrentUser.BirthDate'?: string;
  /** @pattern ^-?(?:0|[1-9]\d*)$ */
  'CurrentUser.BankCustomerNumber'?: number | string;
  'RequestInfo.Token'?: string;
  'RequestInfo.APIKey'?: string;
  'RequestInfo.Version'?: string;
  'RequestInfo.IP'?: string;
  'RequestInfo.MobileNumber'?: string;
  'RequestInfo.DeviceInfo'?: string;
  'RequestInfo.UserAgent'?: string;
  'RequestInfo.UserTokenId'?: string;
  'RequestInfo.AppId'?: AppEnum;
  'RequestInfo.DeviceTypeId'?: DeviceTypeEnum;
  'RequestInfo.RequestTime'?: string;
  'RequestInfo.RequestUrl'?: string;
  'RequestInfo.Language'?: LanguageTypeEnum;
  /** @pattern ^-?(?:0|[1-9]\d*)$ */
  'RequestInfo.ServiceStatus'?: number | string;
  'RequestInfo.ResponseModel'?: unknown;
  'RequestInfo.ApiKeyInternal'?: string;
  'RequestInfo.NationalCode'?: string;
  'RequestInfo.AccessToken'?: string;
  IsLogin?: boolean;
};

export type PanelUsersGetParams = {
  IsActive?: boolean;
  ApplicationId?: string;
  Term?: string;
  /** @pattern ^-?(?:0|[1-9]\d*)$ */
  Page?: number | string;
  /** @pattern ^-?(?:0|[1-9]\d*)$ */
  PageSize?: number | string;
  /** @pattern ^-?(?:0|[1-9]\d*)$ */
  'CurrentUser.Id'?: number | string;
  'CurrentUser.UserName'?: string;
  'CurrentUser.TosanToken'?: string;
  'CurrentUser.NationalCode'?: string;
  'CurrentUser.BirthDate'?: string;
  /** @pattern ^-?(?:0|[1-9]\d*)$ */
  'CurrentUser.BankCustomerNumber'?: number | string;
  'RequestInfo.Token'?: string;
  'RequestInfo.APIKey'?: string;
  'RequestInfo.Version'?: string;
  'RequestInfo.IP'?: string;
  'RequestInfo.MobileNumber'?: string;
  'RequestInfo.DeviceInfo'?: string;
  'RequestInfo.UserAgent'?: string;
  'RequestInfo.UserTokenId'?: string;
  'RequestInfo.AppId'?: AppEnum;
  'RequestInfo.DeviceTypeId'?: DeviceTypeEnum;
  'RequestInfo.RequestTime'?: string;
  'RequestInfo.RequestUrl'?: string;
  'RequestInfo.Language'?: LanguageTypeEnum;
  /** @pattern ^-?(?:0|[1-9]\d*)$ */
  'RequestInfo.ServiceStatus'?: number | string;
  'RequestInfo.ResponseModel'?: unknown;
  'RequestInfo.ApiKeyInternal'?: string;
  'RequestInfo.NationalCode'?: string;
  'RequestInfo.AccessToken'?: string;
  IsLogin?: boolean;
};

export type BranchesGetParams = {
  IsActive?: boolean;
  Term?: string;
  /** @pattern ^-?(?:0|[1-9]\d*)$ */
  Page?: number | string;
  /** @pattern ^-?(?:0|[1-9]\d*)$ */
  PageSize?: number | string;
  /** @pattern ^-?(?:0|[1-9]\d*)$ */
  'CurrentUser.Id'?: number | string;
  'CurrentUser.UserName'?: string;
  'CurrentUser.TosanToken'?: string;
  'CurrentUser.NationalCode'?: string;
  'CurrentUser.BirthDate'?: string;
  /** @pattern ^-?(?:0|[1-9]\d*)$ */
  'CurrentUser.BankCustomerNumber'?: number | string;
  'RequestInfo.Token'?: string;
  'RequestInfo.APIKey'?: string;
  'RequestInfo.Version'?: string;
  'RequestInfo.IP'?: string;
  'RequestInfo.MobileNumber'?: string;
  'RequestInfo.DeviceInfo'?: string;
  'RequestInfo.UserAgent'?: string;
  'RequestInfo.UserTokenId'?: string;
  'RequestInfo.AppId'?: AppEnum;
  'RequestInfo.DeviceTypeId'?: DeviceTypeEnum;
  'RequestInfo.RequestTime'?: string;
  'RequestInfo.RequestUrl'?: string;
  'RequestInfo.Language'?: LanguageTypeEnum;
  /** @pattern ^-?(?:0|[1-9]\d*)$ */
  'RequestInfo.ServiceStatus'?: number | string;
  'RequestInfo.ResponseModel'?: unknown;
  'RequestInfo.ApiKeyInternal'?: string;
  'RequestInfo.NationalCode'?: string;
  'RequestInfo.AccessToken'?: string;
  IsLogin?: boolean;
};

export type ApplicationsGetParams = {
  IsActive?: boolean;
  Term?: string;
  /** @pattern ^-?(?:0|[1-9]\d*)$ */
  Page?: number | string;
  /** @pattern ^-?(?:0|[1-9]\d*)$ */
  PageSize?: number | string;
  /** @pattern ^-?(?:0|[1-9]\d*)$ */
  'CurrentUser.Id'?: number | string;
  'CurrentUser.UserName'?: string;
  'CurrentUser.TosanToken'?: string;
  'CurrentUser.NationalCode'?: string;
  'CurrentUser.BirthDate'?: string;
  /** @pattern ^-?(?:0|[1-9]\d*)$ */
  'CurrentUser.BankCustomerNumber'?: number | string;
  'RequestInfo.Token'?: string;
  'RequestInfo.APIKey'?: string;
  'RequestInfo.Version'?: string;
  'RequestInfo.IP'?: string;
  'RequestInfo.MobileNumber'?: string;
  'RequestInfo.DeviceInfo'?: string;
  'RequestInfo.UserAgent'?: string;
  'RequestInfo.UserTokenId'?: string;
  'RequestInfo.AppId'?: AppEnum;
  'RequestInfo.DeviceTypeId'?: DeviceTypeEnum;
  'RequestInfo.RequestTime'?: string;
  'RequestInfo.RequestUrl'?: string;
  'RequestInfo.Language'?: LanguageTypeEnum;
  /** @pattern ^-?(?:0|[1-9]\d*)$ */
  'RequestInfo.ServiceStatus'?: number | string;
  'RequestInfo.ResponseModel'?: unknown;
  'RequestInfo.ApiKeyInternal'?: string;
  'RequestInfo.NationalCode'?: string;
  'RequestInfo.AccessToken'?: string;
  IsLogin?: boolean;
};

export type AccessReviewsGetParams = {
  Status?: EAccessReviewStatus;
  Term?: string;
  /** @pattern ^-?(?:0|[1-9]\d*)$ */
  Page?: number | string;
  /** @pattern ^-?(?:0|[1-9]\d*)$ */
  PageSize?: number | string;
  /** @pattern ^-?(?:0|[1-9]\d*)$ */
  'CurrentUser.Id'?: number | string;
  'CurrentUser.UserName'?: string;
  'CurrentUser.TosanToken'?: string;
  'CurrentUser.NationalCode'?: string;
  'CurrentUser.BirthDate'?: string;
  /** @pattern ^-?(?:0|[1-9]\d*)$ */
  'CurrentUser.BankCustomerNumber'?: number | string;
  'RequestInfo.Token'?: string;
  'RequestInfo.APIKey'?: string;
  'RequestInfo.Version'?: string;
  'RequestInfo.IP'?: string;
  'RequestInfo.MobileNumber'?: string;
  'RequestInfo.DeviceInfo'?: string;
  'RequestInfo.UserAgent'?: string;
  'RequestInfo.UserTokenId'?: string;
  'RequestInfo.AppId'?: AppEnum;
  'RequestInfo.DeviceTypeId'?: DeviceTypeEnum;
  'RequestInfo.RequestTime'?: string;
  'RequestInfo.RequestUrl'?: string;
  'RequestInfo.Language'?: LanguageTypeEnum;
  /** @pattern ^-?(?:0|[1-9]\d*)$ */
  'RequestInfo.ServiceStatus'?: number | string;
  'RequestInfo.ResponseModel'?: unknown;
  'RequestInfo.ApiKeyInternal'?: string;
  'RequestInfo.NationalCode'?: string;
  'RequestInfo.AccessToken'?: string;
  IsLogin?: boolean;
};

