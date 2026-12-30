import { ENDPOINTS } from '@/constant/endpoints';
import { http } from '@/services/http';
import { type PaginatedResponse } from '@/types/common';

import { type FacilityContract, type FacilityContractListParams, type FacilityType } from './types';

const { FACILITY_CONTRACTS } = ENDPOINTS;

/** لیست انواع تسهیلات برای سلکت جستجو */
export const getFacilityTypes = () => http.get<FacilityType[]>(FACILITY_CONTRACTS.TYPES);

/** لیست قراردادهای تسهیلات با فیلتر و صفحه‌بندی سمت سرور */
export const getFacilityContracts = (params: FacilityContractListParams) =>
  http.get<PaginatedResponse<FacilityContract>>(FACILITY_CONTRACTS.LIST, { params });

/** دانلود PDF قرارداد با شناسه قرارداد */
export const downloadFacilityContract = ({ contractId, facilityNumber }: FacilityContract) =>
  http.download(FACILITY_CONTRACTS.DOWNLOAD(contractId), `قرارداد-${facilityNumber}.pdf`);
