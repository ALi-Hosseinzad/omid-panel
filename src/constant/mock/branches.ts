import {
  BRANCH_STATUS,
  type Branch,
  type BranchLookupItem,
  type BranchStatusOption,
  type City,
  type Province,
} from '@/features/branches/types';

export const MOCK_BRANCH_STATUSES: BranchStatusOption[] = [
  { id: BRANCH_STATUS.ACTIVE, title: 'فعال' },
  { id: BRANCH_STATUS.INACTIVE, title: 'غیرفعال' },
  { id: BRANCH_STATUS.MERGED, title: 'ادغام‌شده' },
  { id: BRANCH_STATUS.DELETED, title: 'حذف‌شده' },
];

export const MOCK_PROVINCES: Province[] = [
  { id: 1, title: 'تهران' },
  { id: 2, title: 'اصفهان' },
  { id: 3, title: 'فارس' },
  { id: 4, title: 'خراسان رضوی' },
];

export const MOCK_CITIES: City[] = [
  { id: 11, provinceId: 1, title: 'تهران' },
  { id: 12, provinceId: 1, title: 'شهریار' },
  { id: 21, provinceId: 2, title: 'اصفهان' },
  { id: 22, provinceId: 2, title: 'کاشان' },
  { id: 31, provinceId: 3, title: 'شیراز' },
  { id: 41, provinceId: 4, title: 'مشهد' },
];

export const MOCK_BRANCHES: Branch[] = [
  {
    id: 1,
    name: 'شعبه مرکزی تهران',
    code: '1101',
    provinceId: 1,
    provinceTitle: 'تهران',
    cityId: 11,
    cityTitle: 'تهران',
    statusId: BRANCH_STATUS.ACTIVE,
    statusTitle: 'فعال',
    address:
      'تهران، خیابان فردوسی، نرسیده به چهارراه استانبول، کوچه بانک ملی، پلاک ۱۲، طبقه همکف، واحد شرقی، جنب ساختمان پست مرکزی',
    phone: '02166778899',
    postalCode: '1136547890',
    description:
      'شعبه اصلی بانک در استان تهران؛ امور مرکزی، حساب‌های سازمانی و تسویه چک از این شعبه انجام می‌شود.',
    lastChangedBy: 'admin',
    lastChangedAt: '2025-11-01T10:30:00',
  },
  {
    id: 2,
    name: 'شعبه ونک',
    code: '1205',
    provinceId: 1,
    provinceTitle: 'تهران',
    cityId: 11,
    cityTitle: 'تهران',
    statusId: BRANCH_STATUS.ACTIVE,
    statusTitle: 'فعال',
    address:
      'تهران، میدان ونک، ابتدای خیابان گاندی جنوبی، برج آسمان، ورودی B، طبقه همکف، واحد تجاری ۱۰۴، روبه‌روی ایستگاه مترو ونک',
    phone: '02188776655',
    postalCode: '1998765432',
    description: 'در مجتمع تجاری آسمان؛ پذیرش مشتریان حقوقی در نیمه نخست ساعت کاری انجام می‌شود.',
    lastChangedBy: 'branch',
    lastChangedAt: '2025-10-20T14:00:00',
  },
  {
    id: 3,
    name: 'شعبه اصفهان',
    code: '1302',
    provinceId: 2,
    provinceTitle: 'اصفهان',
    cityId: 21,
    cityTitle: 'اصفهان',
    statusId: BRANCH_STATUS.INACTIVE,
    statusTitle: 'غیرفعال',
    address:
      'اصفهان، خیابان چهارباغ عباسی، بین چهارراه نظر و سی‌وسه‌پل، مجتمع تجاری نقش جهان، بلوک ۲، طبقه اول، واحد ۲۰۸',
    phone: '03132221100',
    postalCode: '8145678901',
    description:
      'به دلیل بازسازی ساختمان موقتاً غیرفعال است و مراجعه‌ها به شعبه کاشان هدایت می‌شوند.',
    lastChangedBy: 'admin',
    lastChangedAt: '2025-09-12T09:15:00',
  },
  {
    id: 4,
    name: 'شعبه شیراز',
    code: '1408',
    provinceId: 3,
    provinceTitle: 'فارس',
    cityId: 31,
    cityTitle: 'شیراز',
    statusId: BRANCH_STATUS.MERGED,
    statusTitle: 'ادغام‌شده',
    address:
      'شیراز، بلوار زند، ابتدای خیابان کریمخان زند، نبش کوچه ۱۲، پلاک ۴۵، ساختمان بانک، طبقه همکف، واحد جنوبی',
    phone: '07132334455',
    postalCode: '7134567890',
    description: 'این شعبه از ۱۴۰۴/۰۵/۱۰ در شعبه مرکزی تهران ادغام شد و پذیرش مشتری ندارد.',
    lastChangedBy: 'admin',
    lastChangedAt: '2025-08-01T11:00:00',
    mergeTargetBranchId: 1,
    mergeTargetBranchName: 'شعبه مرکزی تهران',
  },
  {
    id: 5,
    name: 'شعبه مشهد',
    code: '1501',
    provinceId: 4,
    provinceTitle: 'خراسان رضوی',
    cityId: 41,
    cityTitle: 'مشهد',
    statusId: BRANCH_STATUS.DELETED,
    statusTitle: 'حذف‌شده',
    address:
      'مشهد، خیابان امام رضا، حدفاصل فلکه آب و میدان بسیج، مجتمع تجاری رضوی، ورودی اصلی، طبقه همکف، واحد تجاری ۱۸، جنب داروخانه مرکزی',
    phone: '05138556677',
    postalCode: '9134567890',
    description: null,
    lastChangedBy: 'admin',
    lastChangedAt: '2025-07-18T16:45:00',
  },
  {
    id: 6,
    name: 'شعبه کاشان',
    code: '1310',
    provinceId: 2,
    provinceTitle: 'اصفهان',
    cityId: 22,
    cityTitle: 'کاشان',
    statusId: BRANCH_STATUS.ACTIVE,
    statusTitle: 'فعال',
    address:
      'کاشان، میدان کمال‌الملک، خیابان آیت‌الله کاشانی، بعد از میدان ۱۵ خرداد، کوچه بانک، پلاک ۷، ساختمان اداری، طبقه همکف',
    phone: '03155443322',
    postalCode: '8712345678',
    description: 'شعبه خدماتی با باجه ارز؛ بررسی وام‌های خرد نیز از این شعبه پیگیری می‌شود.',
    lastChangedBy: 'branch',
    lastChangedAt: '2025-11-10T08:20:00',
  },
  {
    id: 7,
    name: 'شعبه شهریار',
    code: '1212',
    provinceId: 1,
    provinceTitle: 'تهران',
    cityId: 12,
    cityTitle: 'شهریار',
    statusId: BRANCH_STATUS.INACTIVE,
    statusTitle: 'غیرفعال',
    address:
      'شهریار، جاده قدیم کرج، کیلومتر ۳، بعد از پل آبرسانی، مجتمع تجاری شهریار مال، فاز ۱، طبقه همکف، واحد تجاری ۳۲',
    phone: '02165221100',
    postalCode: '3356789012',
    description:
      'فعلاً فقط پرداخت‌های داخلی انجام می‌شود؛ افتتاح حساب جدید به اطلاع بعدی موکول شده است.',
    lastChangedBy: 'admin',
    lastChangedAt: '2025-06-05T12:00:00',
  },
  {
    id: 8,
    name: 'شعبه تبریز قدیم',
    code: '1600',
    provinceId: 1,
    provinceTitle: 'تهران',
    cityId: 11,
    cityTitle: 'تهران',
    statusId: BRANCH_STATUS.MERGED,
    statusTitle: 'ادغام‌شده',
    address:
      'تهران، خیابان ولیعصر، بالاتر از پارک‌وی، نبش خیابان بیدار، پلاک ۲۱۸۰، ساختمان قدیم بانک، طبقه همکف، واحد غربی روبه‌روی ایستگاه اتوبوس',
    phone: '02122001122',
    postalCode: '1434567890',
    description: 'این شعبه در ۱۴۰۴/۰۳/۰۱ در شعبه ونک ادغام شد و حساب‌های آن منتقل گردید.',
    lastChangedBy: 'admin',
    lastChangedAt: '2025-05-22T13:30:00',
    mergeTargetBranchId: 2,
    mergeTargetBranchName: 'شعبه ونک',
  },
];

export const toBranchLookup = (branches: Branch[]): BranchLookupItem[] =>
  branches
    .filter(
      (item) => item.statusId === BRANCH_STATUS.ACTIVE || item.statusId === BRANCH_STATUS.INACTIVE,
    )
    .map((item) => ({ id: item.id, name: item.name, code: item.code }));
