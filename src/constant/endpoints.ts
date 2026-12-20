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
    LIST: '/facility-contracts',
    TYPES: '/facility-contracts/types',
    DOWNLOAD: (facilityNumber: string) => `/facility-contracts/${facilityNumber}/contract`,
  },
  AUTH: {
    LOGIN: '/api/v1/authentication/login',
    CHANGE_PASSWORD: '/api/v1/authentication/login/change-password',
    VERIFY_OTP: '/api/v1/authentication/login/otp',
    RESEND_OTP: '/api/v1/authentication/login/otp/resend',
    LOGOUT: '/api/v1/authentication/logout',
    MY_PASSWORD: '/api/v1/authentication/my-password',
    STEP_UP: '/api/v1/authentication/step-up',
    /** ساخت کپچا — در ماک هاردکد؛ در محیط تست از بک‌اند */
    CAPTCHA: '/api/v1/authentication/captcha',
    /** منوی سایدبار کاربر */
    MAIN_MENU: '/identity/Authentication/MainMenu',
  },
  USER_MANAGEMENT: {
    /** کاربران پنل: لیست و جزئیات در بک‌اند هست؛ ایجاد/ویرایش/حذف را بکند ندارد */
    USERS: '/identity/UserManagement/PanelUsers',
    USER: (id: number | string) => `/identity/UserManagement/PanelUsers/${id}`,
    USER_ACTIVE: (id: number | string) => `/identity/UserManagement/PanelUsers/${id}/Active`,
    ROLES: '/identity/UserManagement/Roles',
    ROLE: (id: number | string) => `/identity/UserManagement/Roles/${id}`,
    ACCESSES: '/identity/UserManagement/Accesses',
    ACCESS: (id: number | string) => `/identity/UserManagement/Accesses/${id}`,
    GROUPS: '/identity/UserManagement/Groups',
    GROUP: (id: number | string) => `/identity/UserManagement/Groups/${id}`,
    ACCESS_MATRIX: '/identity/UserManagement/AccessMatrix',
  },
} as const;
