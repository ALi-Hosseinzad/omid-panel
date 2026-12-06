export const QUERY_KEYS = {
  USERS: {
    ALL: ['users'],
    LIST: (page: number, pageSize: number) => ['users', 'list', page, pageSize],
    DETAIL: (id: number) => ['users', 'detail', id],
    ROLES: ['users', 'roles'],
  },
  BRANCHES: {
    ALL: ['branches'],
    LIST: (page: number, pageSize: number, filters: unknown) => [
      'branches',
      'list',
      page,
      pageSize,
      filters,
    ],
    DETAIL: (id: number) => ['branches', 'detail', id],
    STATUSES: ['branches', 'statuses'],
    PROVINCES: ['branches', 'provinces'],
    CITIES: (provinceId: number) => ['branches', 'cities', provinceId],
    LOOKUP: ['branches', 'lookup'],
  },
  FACILITY_CONTRACTS: {
    ALL: ['facility-contracts'],
    LIST: (page: number, pageSize: number, filters: unknown) => [
      'facility-contracts',
      'list',
      page,
      pageSize,
      filters,
    ],
    TYPES: ['facility-contracts', 'types'],
  },
  CAPTCHA: ['auth', 'captcha'],
  MAIN_MENU: ['main-menu'],
} as const;
