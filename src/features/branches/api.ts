import { ENDPOINTS } from '@/constant/endpoints';
import { http, type RequestConfig } from '@/services/http';
import { type PaginatedResponse } from '@/types/common';

import {
  type Branch,
  type BranchListParams,
  type BranchLookupItem,
  type BranchPayload,
  type BranchStatusOption,
  type City,
  type Province,
} from './types';

const { BRANCHES } = ENDPOINTS;

export const getBranches = (params: BranchListParams) =>
  http.get<PaginatedResponse<Branch>>(BRANCHES.LIST, { params });

export const getBranch = (id: number) => http.get<Branch>(BRANCHES.DETAIL(id));

export const createBranch = (body: BranchPayload, config?: RequestConfig) =>
  http.post(BRANCHES.LIST, body, config);

export const updateBranch = (id: number, body: BranchPayload, config?: RequestConfig) =>
  http.put(BRANCHES.DETAIL(id), { ...body, id }, config);

export const deleteBranch = (id: number) => http.delete<void>(BRANCHES.DETAIL(id));

export const getBranchStatuses = () => http.get<BranchStatusOption[]>(BRANCHES.STATUSES);

export const getProvinces = () => http.get<Province[]>(BRANCHES.PROVINCES);

export const getCities = (provinceId: number) =>
  http.get<City[]>(BRANCHES.CITIES, { params: { provinceId } });

/** سلکت ادغام: فقط نام و کد (بدون شعبه فعلی در UI فیلتر می‌شود) */
export const getBranchLookup = () => http.get<BranchLookupItem[]>(BRANCHES.LOOKUP);
