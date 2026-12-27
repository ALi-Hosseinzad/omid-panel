import { type PageParams } from '@/types/common';

/** نقش کاربر در پاسخ PanelUsers */
export interface UserRole {
  roleId: string;
  persianTitle: string | null;
  allowedScopeType: number;
}

/**
 * کاربر پنل (پاسخ PanelUsers/{id} بک‌اند؛ مدل آن در سوئگر تعریف نشده).
 * رمز عبور هیچ‌وقت از سرور برگردانده نمی‌شود.
 */
export interface User {
  id: string;
  userName: string;
  mobileNumber?: string | null;
  nationalCode?: string | null;
  email: string | null;
  personId: number | null;
  /** وضعیت کاربر (با activate/deactivate تغییر می‌کند) */
  isActive: boolean;
  creationTime: string;
  fullName: string;
  userCode: string;
  branchCode: string;
  branchName: string;
  companyId: string | null;
  roles: UserRole[];
}

/** بدنه ثبت/ویرایش؛ در ویرایش، رمز خالی یعنی رمز قبلی تغییر نکند */
export interface UserPayload {
  userName: string;
  password?: string;
  mobileNumber: string;
  nationalCode: string;
  fullName: string;
  userCode: string;
  branchName: string;
  branchCode: string;
  /** نقش کاربر (فعلاً هر کاربر فقط یک نقش دارد) */
  roleId: string | null;
}

export interface UserListParams extends PageParams {
  term?: string;
}

/** نقش برای سلکت فرم کاربر (مدل پاسخ در swagger تعریف نشده) */
export interface Role {
  id: string;
  persianTitle: string | null;
  title: string | null;
}
