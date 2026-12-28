import { delay, http } from 'msw';

import { ENDPOINTS } from '@/constant/endpoints';
import { MOCK_ROLES, type MockManagedUser } from '@/constant/mock';
import { type UserPayload } from '@/features/users/types';
import { getNationalCodeError, getNewPasswordError } from '@/utils/validation';
import { mobileNumberRule } from '@/features/users/validation';
import { toEnglishDigits } from '@/utils/date';

import { db } from '../db';
import { api, json } from '../utils';
import { logAction } from '../audit';

const withoutPassword = ({ password: _password, ...user }: MockManagedUser) => user;

const notFound = () =>
  json({ isSuccess: false, error: { message: 'کاربر یافت نشد.' } }, { status: 404 });

const duplicate = () =>
  json(
    {
      isSuccess: false,
      error: {
        message: 'این نام کاربری قبلاً ثبت شده است.',
        validationErrors: { userName: ['این نام کاربری قبلاً ثبت شده است.'] },
      },
    },
    { status: 409 },
  );

const isTaken = (userName: string, exceptId?: string) =>
  db.users.some((user) => user.userName === userName && user.id !== exceptId);

/** نقش انتخاب‌شده (roleId) → roles پاسخ بک‌اند */
const toRoles = (roleId: string | null) =>
  MOCK_ROLES.filter((role) => role.id === roleId).map((role) => ({
    roleId: role.id,
    persianTitle: role.persianTitle,
    allowedScopeType: 0,
  }));

/** کدها با ارقام انگلیسی ذخیره می‌شوند */
const normalize = (body: Omit<UserPayload, 'roleId'>) => ({
  ...body,
  userName: body.userName.trim(),
  userCode: toEnglishDigits(body.userCode),
  branchCode: toEnglishDigits(body.branchCode),
  mobileNumber: toEnglishDigits(body.mobileNumber ?? ''),
  nationalCode: toEnglishDigits(body.nationalCode ?? ''),
});

const validateUserNumbers = (body: Pick<UserPayload, 'mobileNumber' | 'nationalCode'>) => {
  if (!mobileNumberRule.pattern.test(body.mobileNumber)) {
    return json(
      { isSuccess: false, error: { message: mobileNumberRule.message } },
      { status: 422 },
    );
  }
  const nationalCodeError = getNationalCodeError(body.nationalCode);
  if (nationalCodeError) {
    return json({ isSuccess: false, error: { message: nationalCodeError } }, { status: 422 });
  }
};

const paginate = <T>(list: T[], request: Request) => {
  const url = new URL(request.url);
  const page = Number(url.searchParams.get('page') ?? 1);
  const pageSize = Number(url.searchParams.get('pageSize') ?? 10);
  const start = (page - 1) * pageSize;
  return { items: list.slice(start, start + pageSize), totalCount: list.length, page, pageSize };
};

export const userHandlers = [
  http.get(api(ENDPOINTS.USER_MANAGEMENT.ROLES), async ({ request }) => {
    await delay(200);
    return json(paginate(MOCK_ROLES, request));
  }),

  ...[true, false].map((isActive) => {
    const path = isActive
      ? ENDPOINTS.USER_MANAGEMENT.USER_ACTIVATE(':id')
      : ENDPOINTS.USER_MANAGEMENT.USER_DEACTIVATE(':id');
    return http.post(api(path), async ({ params, request }) => {
      await delay(200);
      const user = db.users.find((item) => item.id === params.id);
      if (!user) return notFound();
      user.isActive = isActive;
      logAction(request, 'user', `${isActive ? 'فعال' : 'غیرفعال'}‌سازی کاربر: ${user.userName}`);
      return json(true);
    });
  }),

  http.get(api(ENDPOINTS.USER_MANAGEMENT.USERS), async ({ request }) => {
    await delay(250);
    const { totalCount, ...page } = paginate(db.users.map(withoutPassword), request);
    return json({ ...page, total: totalCount });
  }),

  http.get(api(ENDPOINTS.USER_MANAGEMENT.USER(':id')), async ({ params }) => {
    await delay(200);
    const user = db.users.find((item) => item.id === params.id);
    return user ? json(withoutPassword(user)) : notFound();
  }),

  http.post(api(ENDPOINTS.USER_MANAGEMENT.USERS), async ({ request }) => {
    await delay(300);
    const { roleIds, ...fields } = (await request.json()) as Omit<UserPayload, 'roleId'> & {
      roleIds: string[];
    };
    const body = normalize(fields);
    if (!body.password) {
      return json(
        { isSuccess: false, error: { message: 'رمز عبور الزامی است.' } },
        { status: 422 },
      );
    }
    const passwordError = getNewPasswordError(body.password);
    if (passwordError)
      return json({ isSuccess: false, error: { message: passwordError } }, { status: 422 });
    const invalidNumbers = validateUserNumbers(body);
    if (invalidNumbers) return invalidNumbers;
    if (isTaken(body.userName)) return duplicate();
    const user = {
      ...body,
      roles: toRoles(roleIds?.[0] ?? null),
      id: String(Math.max(0, ...db.users.map((item) => Number(item.id))) + 1),
      password: body.password,
      email: null,
      personId: null,
      isActive: true,
      creationTime: new Date().toISOString(),
      companyId: null,
    };
    db.users.push(user);
    logAction(request, 'user', `ثبت کاربر جدید: ${user.fullName} (${user.userName})`);
    return json(withoutPassword(user), { status: 201 });
  }),

  http.put(api(ENDPOINTS.USER_MANAGEMENT.USER(':id')), async ({ params, request }) => {
    await delay(300);
    const user = db.users.find((item) => item.id === params.id);
    if (!user) return notFound();
    const { password, ...body } = normalize((await request.json()) as UserPayload);
    if (password) {
      const auth = db.authUsers.find((item) => item.profile.panelUserId === user.id);
      const error = getNewPasswordError(password, auth?.password ?? user.password);
      if (error) return json({ isSuccess: false, error: { message: error } }, { status: 422 });
    }
    const invalidNumbers = validateUserNumbers(body);
    if (invalidNumbers) return invalidNumbers;
    if (isTaken(body.userName, user.id)) return duplicate();
    const before = structuredClone(user);
    Object.assign(user, body, password ? { password } : {});
    logAction(request, 'user', `ویرایش کاربر: ${user.fullName} (${user.userName})`, {
      entity: 'user',
      id: user.id,
      before,
    });
    return json(withoutPassword(user));
  }),

  http.put(api(ENDPOINTS.USER_MANAGEMENT.USER_ROLES(':id')), async ({ params, request }) => {
    const user = db.users.find((item) => item.id === params.id);
    if (!user) return notFound();
    const { roleIds } = (await request.json()) as { roleIds: string[] };
    user.roles = toRoles(roleIds?.[0] ?? null);
    return json(true);
  }),
  http.post(
    api(ENDPOINTS.USER_MANAGEMENT.USER_RESET_PASSWORD(':id')),
    async ({ params, request }) => {
      const user = db.users.find((item) => item.id === params.id);
      if (!user) return notFound();
      const { newPassword } = (await request.json()) as { newPassword: string };
      const auth = db.authUsers.find((item) => item.profile.panelUserId === user.id);
      const error = getNewPasswordError(newPassword, auth?.password ?? user.password);
      if (error) return json({ isSuccess: false, error: { message: error } }, { status: 422 });
      user.password = newPassword;
      if (auth) {
        auth.password = newPassword;
        auth.mustChangePassword = true;
      }
      return json(true);
    },
  ),
];
