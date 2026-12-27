import { ENDPOINTS } from '@/constant/endpoints';
import { http, type RequestConfig } from '@/services/http';
import { type PageParams, type PaginatedResponse } from '@/types/common';

import { type Role, type User, type UserListParams, type UserPayload } from './types';

const { USER_MANAGEMENT } = ENDPOINTS;

// ---------------- کاربران ----------------

export const getUsers = (params: UserListParams) =>
  http.get<PaginatedResponse<User>>(USER_MANAGEMENT.USERS, { params });

export const getUser = (id: string) => http.get<User>(USER_MANAGEMENT.USER(id));

export const createUser = ({ roleId, ...body }: UserPayload, config?: RequestConfig) =>
  http.post(USER_MANAGEMENT.USERS, { ...body, roleIds: roleId === null ? [] : [roleId] }, config);

export const updateUser = async (
  user: User,
  { roleId, password, ...body }: UserPayload,
  config?: RequestConfig,
) => {
  const id = user.id;
  const silentSuccess = { ...config, successToast: false };
  const roleChanged = roleId !== (user.roles[0]?.roleId ?? null);
  await http.put(
    USER_MANAGEMENT.USER(id),
    { ...body, id, email: user.email },
    roleChanged || password ? silentSuccess : config,
  );
  if (roleChanged)
    await http.put(
      USER_MANAGEMENT.USER_ROLES(id),
      { id, roleIds: roleId === null ? [] : [roleId], companyId: user.companyId },
      password ? silentSuccess : config,
    );
  if (password)
    await http.post(USER_MANAGEMENT.USER_RESET_PASSWORD(id), { id, newPassword: password }, config);
};

export const setUserActive = (id: string, isActive: boolean) =>
  http.post<unknown>(
    isActive ? USER_MANAGEMENT.USER_ACTIVATE(id) : USER_MANAGEMENT.USER_DEACTIVATE(id),
  );

// ---------------- نقش‌ها ----------------

/** برای سلکت نقش در فرم کاربر */
export const getRoles = (params: PageParams & { term?: string }) =>
  http.get<PaginatedResponse<Role>>(USER_MANAGEMENT.ROLES, { params });
