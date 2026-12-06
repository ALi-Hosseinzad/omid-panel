/**
 * ثبت لاگ عملیات در ماک — بدون سوئگر facility / audit log، فعلاً no-op است
 * تا handlerهای کاربران بدون وابستگی به دیتابیس لاگ کار کنند.
 */
export const logAction = (
  _request: Request,
  _type: string,
  _details: string,
  _snapshot?: { entity: string; id: string; before: object },
) => {
  /* intentionally empty */
};
