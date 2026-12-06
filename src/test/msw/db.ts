import { MOCK_BRANCHES } from '@/constant/mock/branches';
import { MOCK_MANAGED_USERS, MOCK_USERS } from '@/constant/mock';

/**
 * دیتابیس ماک در حافظه — شبیه‌ساز بک‌اند.
 * با رفرش صفحه به مقادیر اولیه constant/mock برمی‌گردد.
 */
export const db = {
  authUsers: structuredClone(MOCK_USERS),
  users: structuredClone(MOCK_MANAGED_USERS),
  branches: structuredClone(MOCK_BRANCHES),
  sequence: 100,
};

/** شناسه عددی یکتا (مثل identity دیتابیس) */
export const nextId = () => {
  db.sequence += 1;
  return db.sequence;
};

export const findUserByToken = (authorization: string | null) => {
  const token = authorization?.replace('Bearer ', '');
  return db.authUsers.find((user) => user.token === token);
};

/** صفحه‌بندی ساده لیست (پارامترهای Page و PageSize بک‌اند) */
export const paginate = <T>(list: T[], url: URL, defaultSize = 10) => {
  const page = Number(url.searchParams.get('Page') ?? 1);
  const pageSize = Number(url.searchParams.get('PageSize') ?? defaultSize);
  const start = (page - 1) * pageSize;
  return { items: list.slice(start, start + pageSize), totalCount: list.length, page, pageSize };
};
