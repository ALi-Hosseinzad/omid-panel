import { delay, http } from 'msw';

import { ENDPOINTS } from '@/constant/endpoints';
import { MOCK_FACILITY_CONTRACTS, MOCK_FACILITY_TYPES } from '@/constant/mock';
import { toEnglishDigits } from '@/utils/date';

import { api, fileContent, json } from '../utils';

const paginate = <T>(list: T[], request: Request) => {
  const url = new URL(request.url);
  const page = Number(url.searchParams.get('page') ?? 1);
  const pageSize = Number(url.searchParams.get('pageSize') ?? 10);
  const start = (page - 1) * pageSize;
  return { items: list.slice(start, start + pageSize), totalCount: list.length, page, pageSize };
};

const includesDigits = (value: string, query: string | null) => {
  if (!query?.trim()) return true;
  return toEnglishDigits(value).includes(toEnglishDigits(query.trim()));
};

export const facilityContractHandlers = [
  http.get(api(ENDPOINTS.FACILITY_CONTRACTS.TYPES), async () => {
    await delay(200);
    return json(MOCK_FACILITY_TYPES);
  }),

  http.get(api(ENDPOINTS.FACILITY_CONTRACTS.LIST), async ({ request }) => {
    await delay(300);
    const url = new URL(request.url);
    const facilityTypeId = url.searchParams.get('facilityTypeId');
    const facilityNumber = url.searchParams.get('facilityNumber');
    const branchCode = url.searchParams.get('branchCode');
    const nationalCode = url.searchParams.get('nationalCode');
    const mobile = url.searchParams.get('mobile');

    const filtered = MOCK_FACILITY_CONTRACTS.filter((item) => {
      if (facilityTypeId && item.facilityTypeId !== Number(facilityTypeId)) return false;
      if (!includesDigits(item.facilityNumber, facilityNumber)) return false;
      if (!includesDigits(item.branchCode, branchCode)) return false;
      if (!includesDigits(item.nationalCode, nationalCode)) return false;
      if (!includesDigits(item.mobileNumber, mobile)) return false;
      return true;
    });

    const { totalCount, ...page } = paginate(filtered, request);
    return json({ ...page, total: totalCount });
  }),

  http.get(api(ENDPOINTS.FACILITY_CONTRACTS.DOWNLOAD(':facilityNumber')), async ({ params }) => {
    await delay(400);
    const facilityNumber = String(params.facilityNumber);
    const item = MOCK_FACILITY_CONTRACTS.find((row) => row.facilityNumber === facilityNumber);
    if (!item)
      return json({ isSuccess: false, error: { message: 'قرارداد یافت نشد.' } }, { status: 404 });
    const body = `%PDF-1.4 mock contract ${item.facilityNumber} ${item.fullName}`;
    return fileContent(body, `قرارداد-${facilityNumber}.pdf`, 'application/pdf');
  }),
];
