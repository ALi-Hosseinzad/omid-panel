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
    LIST: '/gateway/facility/api/v1/admin/facility-contracts',
    TYPES: '/gateway/facility/api/facility/all-types',
    DOWNLOAD: (contractId: number | string) =>
      `/gateway/facility/api/v1/admin/facility-contracts/${contractId}/download`,
  },
  AUTH: {
    LOGIN: '/gateway/adminpanel/api/v1/authentication/login',
    CHANGE_PASSWORD: '/gateway/adminpanel/api/v1/authentication/login/change-password',
    VERIFY_OTP: '/gateway/adminpanel/api/v1/authentication/login/otp',
    RESEND_OTP: '/gateway/adminpanel/api/v1/authentication/login/otp/resend',
    MY_PASSWORD: '/gateway/adminpanel/api/v1/authentication/my-password',
    LOGOUT: '/gateway/adminpanel/api/v1/authentication/logout',
    /** ساخت کپچا — در ماک هاردکد؛ در محیط تست از بک‌اند */
    CAPTCHA: '/gateway/adminpanel/api/v1/authentication/captcha',
    /** منوی سایدبار کاربر */
    MAIN_MENU: '/gateway/adminpanel/api/v1/panel-access/main-menu',
    PROFILE: '/gateway/adminpanel/api/v1/panel-access/me',
  },
  USER_MANAGEMENT: {
    /** کاربران پنل؛ حذف در بک‌اند نیست و به‌جای آن فعال/غیرفعال‌سازی داریم */
    USERS: '/gateway/adminpanel/api/v1/panel-users',
    USER: (id: string) => `/gateway/adminpanel/api/v1/panel-users/${id}`,
    USER_ROLES: (id: string) => `/gateway/adminpanel/api/v1/panel-users/${id}/roles`,
    USER_RESET_PASSWORD: (id: string) =>
      `/gateway/adminpanel/api/v1/panel-users/${id}/reset-password`,
    USER_ACTIVATE: (id: string) => `/gateway/adminpanel/api/v1/panel-users/${id}/activate`,
    USER_DEACTIVATE: (id: string) => `/gateway/adminpanel/api/v1/panel-users/${id}/deactivate`,
    ROLES: '/gateway/adminpanel/api/v1/roles',
  },
} as const;
