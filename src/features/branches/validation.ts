import { organizationNameRule } from '@/utils/inputRules';

export const branchNameRule = organizationNameRule;

export const branchCodeRule = {
  pattern: /^\d{1,10}$/,
  message: 'کد شعبه باید ۱ تا ۱۰ رقم باشد.',
};

export const branchPhoneRule = {
  pattern: /^0\d{10}$/,
  message: 'شماره تلفن باید ۱۱ رقم باشد و با ۰ شروع شود.',
};

export const postalCodeRule = {
  pattern: /^\d{10}$/,
  message: 'کد پستی باید ۱۰ رقم باشد.',
};

export const branchAddressRule = {
  max: 200,
  message: 'آدرس حداکثر ۲۰۰ کاراکتر است.',
};
