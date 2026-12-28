import { delay, http } from 'msw';

import {
  MOCK_BRANCH_STATUSES,
  MOCK_CITIES,
  MOCK_PROVINCES,
  toBranchLookup,
} from '@/constant/mock/branches';
import { ENDPOINTS } from '@/constant/endpoints';
import {
  BRANCH_STATUS,
  type Branch,
  type BranchPayload,
  type BranchStatusId,
} from '@/features/branches/types';
import { toEnglishDigits } from '@/utils/date';

import { db, nextId } from '../db';
import { api, json } from '../utils';

const store = () => db.branches;

const paginate = <T>(list: T[], request: Request) => {
  const url = new URL(request.url);
  const page = Number(url.searchParams.get('page') ?? 1);
  const pageSize = Number(url.searchParams.get('pageSize') ?? 10);
  const start = (page - 1) * pageSize;
  return { items: list.slice(start, start + pageSize), totalCount: list.length, page, pageSize };
};

const statusTitle = (id: BranchStatusId) =>
  MOCK_BRANCH_STATUSES.find((item) => item.id === id)?.title ?? '—';

const enrich = (body: BranchPayload, existing?: Branch): Branch => {
  const province = MOCK_PROVINCES.find((item) => item.id === body.provinceId);
  const city = MOCK_CITIES.find((item) => item.id === body.cityId);
  const statusId = (body.statusId ?? existing?.statusId ?? BRANCH_STATUS.ACTIVE) as BranchStatusId;
  const mergeTarget =
    statusId === BRANCH_STATUS.MERGED && body.mergeTargetBranchId
      ? store().find((item) => item.id === body.mergeTargetBranchId)
      : undefined;

  return {
    id: existing?.id ?? nextId(),
    name: body.name.trim(),
    code: toEnglishDigits(body.code),
    provinceId: body.provinceId,
    provinceTitle: province?.title ?? '—',
    cityId: body.cityId,
    cityTitle: city?.title ?? '—',
    statusId,
    statusTitle: statusTitle(statusId),
    address: body.address.trim(),
    phone: toEnglishDigits(body.phone),
    postalCode: toEnglishDigits(body.postalCode),
    description: body.description.trim(),
    lastChangedBy: 'admin',
    lastChangedAt: new Date().toISOString(),
    mergeTargetBranchId: mergeTarget?.id ?? null,
    mergeTargetBranchName: mergeTarget?.name ?? null,
  };
};

const notFound = () =>
  json({ isSuccess: false, error: { message: 'شعبه یافت نشد.' } }, { status: 404 });

export const branchHandlers = [
  http.get(api(ENDPOINTS.BRANCHES.STATUSES), async () => {
    await delay(150);
    return json(MOCK_BRANCH_STATUSES);
  }),

  http.get(api(ENDPOINTS.BRANCHES.PROVINCES), async () => {
    await delay(150);
    return json(MOCK_PROVINCES);
  }),

  http.get(api(ENDPOINTS.BRANCHES.CITIES), async ({ request }) => {
    await delay(200);
    const provinceId = Number(new URL(request.url).searchParams.get('provinceId'));
    return json(MOCK_CITIES.filter((item) => item.provinceId === provinceId));
  }),

  http.get(api(ENDPOINTS.BRANCHES.LOOKUP), async () => {
    await delay(200);
    return json(toBranchLookup(store()));
  }),

  http.get(api(ENDPOINTS.BRANCHES.LIST), async ({ request }) => {
    await delay(250);
    const url = new URL(request.url);
    const code = url.searchParams.get('code');
    const name = url.searchParams.get('name');
    const statusId = url.searchParams.get('statusId');

    const filtered = store().filter((item) => {
      if (code && !toEnglishDigits(item.code).includes(toEnglishDigits(code))) return false;
      if (name && !item.name.includes(name.trim())) return false;
      if (statusId && item.statusId !== Number(statusId)) return false;
      return true;
    });

    const { totalCount, ...page } = paginate(filtered, request);
    return json({ ...page, total: totalCount });
  }),

  http.get(api(ENDPOINTS.BRANCHES.DETAIL(':id')), async ({ params }) => {
    await delay(200);
    const branch = store().find((item) => item.id === Number(params.id));
    return branch ? json(branch) : notFound();
  }),

  http.post(api(ENDPOINTS.BRANCHES.LIST), async ({ request }) => {
    await delay(300);
    const body = (await request.json()) as BranchPayload;
    if (store().some((item) => item.code === toEnglishDigits(body.code))) {
      return json(
        {
          isSuccess: false,
          error: {
            message: 'کد شعبه تکراری است.',
            validationErrors: { code: ['کد شعبه تکراری است.'] },
          },
        },
        { status: 409 },
      );
    }
    const created = enrich({ ...body, statusId: BRANCH_STATUS.ACTIVE });
    store().unshift(created);
    return json(created);
  }),

  http.put(api(ENDPOINTS.BRANCHES.DETAIL(':id')), async ({ params, request }) => {
    await delay(300);
    const id = Number(params.id);
    const index = store().findIndex((item) => item.id === id);
    if (index < 0) return notFound();
    const body = (await request.json()) as BranchPayload;
    if (store().some((item) => item.id !== id && item.code === toEnglishDigits(body.code))) {
      return json(
        {
          isSuccess: false,
          error: {
            message: 'کد شعبه تکراری است.',
            validationErrors: { code: ['کد شعبه تکراری است.'] },
          },
        },
        { status: 409 },
      );
    }
    if (body.statusId === BRANCH_STATUS.MERGED && !body.mergeTargetBranchId) {
      return json(
        { isSuccess: false, error: { message: 'انتخاب شعبه مقصد ادغام الزامی است.' } },
        { status: 422 },
      );
    }
    const updated = enrich(body, store()[index]);
    store()[index] = updated;
    return json(updated);
  }),

  http.delete(api(ENDPOINTS.BRANCHES.DETAIL(':id')), async ({ params }) => {
    await delay(250);
    const id = Number(params.id);
    const index = store().findIndex((item) => item.id === id);
    if (index < 0) return notFound();
    store()[index] = {
      ...store()[index],
      statusId: BRANCH_STATUS.DELETED,
      statusTitle: statusTitle(BRANCH_STATUS.DELETED),
      lastChangedBy: 'admin',
      lastChangedAt: new Date().toISOString(),
      mergeTargetBranchId: null,
      mergeTargetBranchName: null,
    };
    return json(true);
  }),
];
