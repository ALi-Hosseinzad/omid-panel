import { PanelCard } from '@/component/card';
import { useQueryParams } from '@/hooks/useQueryParams';

import { FacilityContractsSearch, FacilityContractsTable } from '../components';
import { type FacilityContractFilters } from '../types';

export const FacilityContractsPage = () => {
  const { params } = useQueryParams();
  const filters: FacilityContractFilters = {
    facilityTypeId: params.facilityTypeId ? Number(params.facilityTypeId) : undefined,
    facilityNumber: params.facilityNumber,
    branchCode: params.branchCode,
    nationalCode: params.nationalCode,
    mobile: params.mobile,
  };

  return (
    <PanelCard
      title="قراردادهای تسهیلات"
      subtitle="فهرست تسهیلات اعطاشده و دانلود قرارداد"
      className="mb-0 flex h-full min-h-0 flex-col overflow-hidden"
      bodyClassName="flex min-h-0 flex-1 flex-col gap-3 overflow-hidden"
    >
      <div className="shrink-0">
        <FacilityContractsSearch />
      </div>
      {/* با تغییر فیلترها جدول از صفحه اول شروع می‌شود؛ فقط بدنه جدول اسکرول می‌خورد */}
      <div className="min-h-0 flex-1 overflow-hidden">
        <FacilityContractsTable key={JSON.stringify(filters)} filters={filters} />
      </div>
    </PanelCard>
  );
};
