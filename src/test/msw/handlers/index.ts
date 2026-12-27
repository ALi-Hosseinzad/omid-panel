import * as identityMocks from '@/api/generated/identity/index.msw';

import { authHandlers } from './auth';
import { branchHandlers } from './branches';
import { failOnceHandler } from './failOnce';
import { facilityContractHandlers } from './facilityContracts';
import { userHandlers } from './users';

/**
 * ماک تولیدشده (Orval) برای همه سرویس‌های سوئگر، با داده تصادفی در قالب پاسخ بک‌اند.
 * هر سرویسی که ماک دستی داشته باشد، ماک دستی‌اش اجرا می‌شود (handlerهای دستی جلوتر ثبت شده‌اند).
 */
const generatedHandlers = [...Object.values(identityMocks)].flatMap((getMocks) => getMocks());

/** ماک‌های دستی: رفتار واقعی (دیتابیس در حافظه، CRUD، خطاهای ۴۰۹/۴۲۲) */
const manualHandlers = [
  failOnceHandler,
  ...authHandlers,
  ...userHandlers,
  ...facilityContractHandlers,
  ...branchHandlers,
];

export const handlers = [...manualHandlers, ...generatedHandlers];
