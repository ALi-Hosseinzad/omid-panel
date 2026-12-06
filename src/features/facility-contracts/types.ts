import { type PageParams } from '@/types/common';

/** نوع تسهیلات برای سلکت فیلتر */
export interface FacilityType {
  id: number;
  title: string;
}

/** یک ردیف لیست قراردادهای تسهیلات */
export interface FacilityContract {
  id: number;
  fullName: string;
  facilityNumber: string;
  facilityTypeId: number;
  facilityTypeTitle: string;
  amount: number;
  mobileNumber: string;
  branchCode: string;
  nationalCode: string;
  branchName: string;
  contractNumber: string;
}

/** فیلترهای جستجو (کوئری آدرس) */
export interface FacilityContractFilters {
  facilityTypeId?: number;
  facilityNumber?: string;
  branchCode?: string;
  nationalCode?: string;
  mobile?: string;
}

export type FacilityContractListParams = PageParams & FacilityContractFilters;
