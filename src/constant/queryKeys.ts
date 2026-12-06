export const QUERY_KEYS = {
  USERS: {
    ALL: ['users'],
    LIST: (page: number, pageSize: number) => ['users', 'list', page, pageSize],
    DETAIL: (id: number) => ['users', 'detail', id],
    ROLES: ['users', 'roles'],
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
