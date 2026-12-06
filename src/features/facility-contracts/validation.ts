import { mobileNumberRule } from '@/features/users/validation';
import { getNationalCodeError } from '@/utils/validation';

/** در جستجو فیلدها اختیاری‌اند؛ فقط اگر مقدار داشته باشند اعتبارسنجی می‌شوند */
export const optionalNationalCodeRule = {
  validator: async (_: unknown, value?: string) => {
    if (!value?.trim()) return;
    const error = getNationalCodeError(value.trim());
    if (error) throw new Error(error);
  },
};

export const optionalMobileRule = {
  validator: async (_: unknown, value?: string) => {
    if (!value?.trim()) return;
    if (!mobileNumberRule.pattern.test(value.trim())) throw new Error(mobileNumberRule.message);
  },
};

export const facilityNumberRule = {
  pattern: /^\d{1,20}$/,
  message: 'شماره تسهیلات باید فقط شامل اعداد باشد.',
};

export const branchCodeSearchRule = {
  pattern: /^\d{1,10}$/,
  message: 'کد شعبه باید ۱ تا ۱۰ رقم باشد.',
};
