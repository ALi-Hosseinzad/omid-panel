import { DownloadOutlined } from '@ant-design/icons';
import { useMutation, useQuery } from '@tanstack/react-query';
import { type ColumnsType } from 'antd/es/table';
import { useState } from 'react';

import { Button } from '@/component/button';
import { Table, usePaging } from '@/component/table';
import { QUERY_KEYS } from '@/constant/queryKeys';
import { toPersianDigits } from '@/utils/date';
import { formatRial } from '@/utils/number';

import { downloadFacilityContract, getFacilityContracts } from '../api';
import { type FacilityContract, type FacilityContractFilters } from '../types';

interface FacilityContractsTableProps {
  filters: FacilityContractFilters;
}

const displayNumber = (value?: string | null) => (value ? toPersianDigits(value) : '—');

/** متن تک‌خطی؛ طول زیاد با اسکرول افقی جدول دیده می‌شود */
const singleLine = (value?: string | null) => (
  <span className="whitespace-nowrap">{value?.trim() ? value : '—'}</span>
);

export const FacilityContractsTable = ({ filters }: FacilityContractsTableProps) => {
  const { page, pageSize, onPageChange } = usePaging();
  const [downloading, setDownloading] = useState<string | null>(null);

  const { data, isFetching, isError, refetch } = useQuery({
    queryKey: QUERY_KEYS.FACILITY_CONTRACTS.LIST(page, pageSize, filters),
    queryFn: () => getFacilityContracts({ page, pageSize, ...filters }),
  });

  const { mutate: download } = useMutation({
    mutationFn: downloadFacilityContract,
    onMutate: (facilityNumber) => setDownloading(facilityNumber),
    onSettled: () => setDownloading(null),
  });

  const columns: ColumnsType<FacilityContract> = [
    {
      title: 'نام و نام خانوادگی',
      dataIndex: 'fullName',
      render: (value: string) => singleLine(value),
    },
    {
      title: 'شماره تسهیلات',
      dataIndex: 'facilityNumber',
      render: (value: string) => singleLine(displayNumber(value)),
    },
    {
      title: 'نوع تسهیلات',
      dataIndex: 'facilityTypeTitle',
      render: (value: string) => singleLine(value),
    },
    {
      title: 'مبلغ تسهیلات',
      dataIndex: 'amount',
      render: (value: number) => singleLine(formatRial(value)),
    },
    {
      title: 'شماره موبایل',
      dataIndex: 'mobileNumber',
      render: (value: string) => singleLine(displayNumber(value)),
    },
    {
      title: 'کد شعبه',
      dataIndex: 'branchCode',
      render: (value: string) => singleLine(displayNumber(value)),
    },
    {
      title: 'کد ملی',
      dataIndex: 'nationalCode',
      render: (value: string) => singleLine(displayNumber(value)),
    },
    {
      title: 'نام شعبه',
      dataIndex: 'branchName',
      render: (value: string) => singleLine(value),
    },
    {
      title: 'شماره قرارداد',
      dataIndex: 'contractNumber',
      render: (value: string) => singleLine(displayNumber(value)),
    },
    {
      title: 'عملیات',
      key: 'actions',
      width: 160,
      fixed: 'left',
      render: (_value, row) => (
        <Button
          variant="outline"
          size="small"
          icon={<DownloadOutlined />}
          loading={downloading === row.facilityNumber}
          onClick={() => download(row.facilityNumber)}
        >
          دانلود قرارداد
        </Button>
      ),
    },
  ];

  return (
    <Table<FacilityContract>
      fill
      columns={columns}
      dataSource={data?.items}
      rowKey="id"
      loading={isFetching}
      error={isError}
      onRetry={() => void refetch()}
      locale={{ emptyText: 'قراردادی یافت نشد.' }}
      pagination={{
        current: page,
        pageSize,
        total: data?.total ?? data?.totalCount,
        onChange: onPageChange,
      }}
    />
  );
};
