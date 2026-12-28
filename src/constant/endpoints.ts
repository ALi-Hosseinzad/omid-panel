/** آدرس‌هایی که سرویس دست‌نویس دارند (بقیه از سرویس‌های تولیدشده @/api/generated) */
export const ENDPOINTS = {
  BRANCHES: {
    LIST: '/base-info/branches',
    DETAIL: (id: number | string) => `/base-info/branches/${id}`,
    STATUSES: '/base-info/branch-statuses',
    PROVINCES: '/base-info/provinces',
    CITIES: '/base-info/cities',
    LOOKUP: '/base-info/branches/lookup',
  },
  FACILITY_CONTRACTS: {
    LIST: '/facility/api/v1/admin/facility-contracts',
    TYPES: '/facility/api/facility/all-types',
    DOWNLOAD: (contractId: number | string) =>
      `/facility/api/v1/admin/facility-contracts/${contractId}/download`,
  },
  AUTH: {
    LOGIN: '/api/v1/authentication/login',
    CHANGE_PASSWORD: '/api/v1/authentication/login/change-password',
    VERIFY_OTP: '/api/v1/authentication/login/otp',
    RESEND_OTP: '/api/v1/authentication/login/otp/resend',
    MY_PASSWORD: '/api/v1/authentication/my-password',
    LOGOUT: '/api/v1/authentication/logout',
    /** ساخت کپچا — در ماک هاردکد؛ در محیط تست از بک‌اند */
    CAPTCHA: '/api/v1/authentication/captcha',
    /** منوی سایدبار کاربر */
    MAIN_MENU: '/api/v1/panel-access/main-menu',
    PROFILE: '/api/v1/panel-access/me',
  },
  USER_MANAGEMENT: {
    /** کاربران پنل؛ حذف در بک‌اند نیست و به‌جای آن فعال/غیرفعال‌سازی داریم */
    USERS: '/api/v1/panel-users',
    USER: (id: string) => `/api/v1/panel-users/${id}`,
    USER_ROLES: (id: string) => `/api/v1/panel-users/${id}/roles`,
    USER_RESET_PASSWORD: (id: string) => `/api/v1/panel-users/${id}/reset-password`,
    USER_ACTIVATE: (id: string) => `/api/v1/panel-users/${id}/activate`,
    USER_DEACTIVATE: (id: string) => `/api/v1/panel-users/${id}/deactivate`,
    ROLES: '/api/v1/roles',
  },
} as const;
