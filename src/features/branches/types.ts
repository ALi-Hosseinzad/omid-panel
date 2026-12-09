import { type PageParams } from '@/types/common';

/** وضعیت شعبه */
export const BRANCH_STATUS = {
  ACTIVE: 1,
  INACTIVE: 2,
  MERGED: 3,
  DELETED: 4,
} as const;

export type BranchStatusId = (typeof BRANCH_STATUS)[keyof typeof BRANCH_STATUS];

export interface BranchStatusOption {
  id: BranchStatusId;
  title: string;
}

export interface Province {
  id: number;
  title: string;
}

export interface City {
  id: number;
  provinceId: number;
  title: string;
}

/** لیست سبک برای سلکت ادغام (نام + کد) */
export interface BranchLookupItem {
  id: number;
  name: string;
  code: string;
}

export interface Branch {
  id: number;
  name: string;
  code: string;
  provinceId: number;
  provinceTitle: string;
  cityId: number;
  cityTitle: string;
  statusId: BranchStatusId;
  statusTitle: string;
  address: string;
  phone: string;
  postalCode: string;
  /** توضیحات شعبه؛ در رکوردهای قدیمی ممکن است null باشد */
  description: string | null;
  lastChangedBy: string;
  lastChangedAt: string;
  /** شعبه مقصد ادغام؛ فقط وقتی وضعیت ادغام‌شده است */
  mergeTargetBranchId?: number | null;
  mergeTargetBranchName?: string | null;
}

export interface BranchFilters {
  code?: string;
  name?: string;
  statusId?: BranchStatusId;
}

export type BranchListParams = PageParams & BranchFilters;

/** بدنه ایجاد/ویرایش */
export interface BranchPayload {
  name: string;
  code: string;
  provinceId: number;
  cityId: number;
  address: string;
  phone: string;
  postalCode: string;
  description: string;
  /** فقط در ویرایش؛ در ایجاد سمت سرویس همیشه فعال است */
  statusId?: BranchStatusId;
  mergeTargetBranchId?: number | null;
}
