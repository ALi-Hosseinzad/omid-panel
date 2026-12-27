/** بدنه ورود */
export interface LoginRequest {
  userName: string;
  password: string;
  captchaToken: string;
  captchaValue: string;
}

export type LoginFormValues = Omit<LoginRequest, 'captchaToken' | 'userName'> & {
  username: string;
};

/** پاسخ کپچا — در swagger جدید مدل آن تعریف نشده */
export interface CaptchaResponse {
  token?: string | null;
  image?: string | null;
}

export interface AuthSessionResponse {
  token: string;
}

export interface LoginResponse {
  token: string | null;
  otpTracker: string | null;
  otpExpireTime: string | null;
  mustChangePassword: boolean;
  maskedMobile: string | null;
}

export interface ChangePasswordFormValues {
  newPassword: string;
  confirmNewPassword: string;
}

export interface ChangePasswordRequest {
  newPassword: string;
  otpTracker: string;
}

export interface VerifyOtpRequest {
  otpTracker: string;
  code: string;
}
