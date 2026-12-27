import { type Role } from '@/features/users/types';

/** نقش‌ها (/api/v1/roles) */
export const MOCK_ROLES: Role[] = [
  {
    id: '1',
    persianTitle: 'مدیر سامانه',
    title: 'Admin',
  },
  {
    id: '2',
    persianTitle: 'کاربر شعبه',
    title: 'Branch',
  },
  {
    id: '3',
    persianTitle: 'مدیر شرکت',
    title: 'CompanyManager',
  },
  {
    id: '4',
    persianTitle: 'تأییدکننده اعتبارات',
    title: 'CreditApprover',
  },
  {
    id: '5',
    persianTitle: 'مشاهده‌گر گزارش‌ها',
    title: 'ReportViewer',
  },
];
