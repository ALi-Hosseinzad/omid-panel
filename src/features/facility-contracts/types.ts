import { type PageParams } from '@/types/common';

/** نوع تسهیلات برای سلکت فیلتر */
export interface FacilityType {
  code: string;
  title: string;
}

/** یک ردیف لیست قراردادهای تسهیلات */
export interface FacilityContract {
  contractId: number;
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
  facilityTypeCode?: string;
  facilityNumber?: string;
  branchCode?: string;
  nationalCode?: string;
  mobileNumber?: string;
}

export type FacilityContractListParams = PageParams & FacilityContractFilters;
