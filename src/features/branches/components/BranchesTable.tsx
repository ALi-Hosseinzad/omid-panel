import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { App, Tooltip } from 'antd';
import { type ColumnsType } from 'antd/es/table';
import { useState } from 'react';
import { toast } from 'sonner';

import { Button } from '@/component/button';
import { StatusChip, type StatusTone } from '@/component/status-chip';
import { Switch } from '@/component/switch';
import { Table, usePaging } from '@/component/table';
import { QUERY_KEYS } from '@/constant/queryKeys';
import { DATE_TIME_FORMAT, formatJalali, toPersianDigits } from '@/utils/date';

import { deleteBranch, getBranches, updateBranch } from '../api';
import { BRANCH_STATUS, type Branch, type BranchFilters, type BranchStatusId } from '../types';

import { BranchFormModal } from './BranchFormModal';

const STATUS_TONE: Record<BranchStatusId, StatusTone> = {
  [BRANCH_STATUS.ACTIVE]: 'success',
  [BRANCH_STATUS.INACTIVE]: 'default',
  [BRANCH_STATUS.MERGED]: 'info',
  [BRANCH_STATUS.DELETED]: 'error',
};

interface BranchesTableProps {
  filters: BranchFilters;
  createOpen: boolean;
  onCreateClose: () => void;
}

const singleLine = (value?: string | null) => (
  <span className="whitespace-nowrap">{value?.trim() ? value : '—'}</span>
);

const canAct = (statusId: number) =>
  statusId === BRANCH_STATUS.ACTIVE || statusId === BRANCH_STATUS.INACTIVE;

export const BranchesTable = ({ filters, createOpen, onCreateClose }: BranchesTableProps) => {
  const { page, pageSize, onPageChange } = usePaging();
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editOpen, setEditOpen] = useState(false);
  const [togglingId, setTogglingId] = useState<number | null>(null);
  const queryClient = useQueryClient();
  const { modal } = App.useApp();

  const { data, isFetching, isError, refetch } = useQuery({
    queryKey: QUERY_KEYS.BRANCHES.LIST(page, pageSize, filters),
    queryFn: () => getBranches({ page, pageSize, ...filters }),
  });

  const invalidate = () => {
    void queryClient.invalidateQueries({ queryKey: QUERY_KEYS.BRANCHES.ALL });
    void queryClient.invalidateQueries({ queryKey: QUERY_KEYS.BRANCHES.LOOKUP });
  };

  const { mutate: remove } = useMutation({
    mutationFn: deleteBranch,
    onSuccess: () => {
      invalidate();
      toast.success('شعبه حذف شد.');
    },
  });

  const { mutate: toggleStatus } = useMutation({
    mutationFn: (branch: Branch) =>
      updateBranch(
        branch.id,
        {
          name: branch.name,
          code: branch.code,
          provinceId: branch.provinceId,
          cityId: branch.cityId,
          address: branch.address,
          phone: branch.phone,
          postalCode: branch.postalCode,
          description: branch.description ?? '',
          statusId:
            branch.statusId === BRANCH_STATUS.ACTIVE
              ? BRANCH_STATUS.INACTIVE
              : BRANCH_STATUS.ACTIVE,
          mergeTargetBranchId: null,
        },
        { successToast: true },
      ),
    onMutate: (branch) => setTogglingId(branch.id),
    onSettled: () => setTogglingId(null),
    onSuccess: invalidate,
  });

  const openEdit = (id: number) => {
    setEditingId(id);
    setEditOpen(true);
  };

  const confirmDelete = (branch: Branch) =>
    modal.confirm({
      title: `حذف شعبه «${branch.name}»`,
      content: 'آیا مطمئنید می‌خواهید این شعبه را حذف کنید؟',
      okText: 'حذف',
      okButtonProps: { danger: true },
      cancelText: 'انصراف',
      onOk: () => remove(branch.id),
    });

  const columns: ColumnsType<Branch> = [
    { title: 'نام شعبه', dataIndex: 'name', render: (v: string) => singleLine(v) },
    { title: 'استان', dataIndex: 'provinceTitle', render: (v: string) => singleLine(v) },
    { title: 'شهر', dataIndex: 'cityTitle', render: (v: string) => singleLine(v) },
    {
      title: 'کد شعبه',
      dataIndex: 'code',
      render: (v: string) => singleLine(toPersianDigits(v)),
    },
    {
      title: 'وضعیت',
      dataIndex: 'statusTitle',
      render: (title: string, row) => (
        <StatusChip tone={STATUS_TONE[row.statusId] ?? 'default'}>{title}</StatusChip>
      ),
    },
    {
      title: 'تغییرات آخرین کاربر',
      dataIndex: 'lastChangedBy',
      render: (v: string) => singleLine(v),
    },
    {
      title: 'تاریخ آخرین تغییر',
      dataIndex: 'lastChangedAt',
      render: (v: string) => (
        <span className="whitespace-nowrap" dir="ltr">
          {toPersianDigits(formatJalali(v, DATE_TIME_FORMAT))}
        </span>
      ),
    },
    {
      title: 'شماره تلفن',
      dataIndex: 'phone',
      render: (v: string) => singleLine(toPersianDigits(v)),
    },
    {
      title: 'کد پستی',
      dataIndex: 'postalCode',
      render: (v: string) => singleLine(toPersianDigits(v)),
    },
    { title: 'آدرس', dataIndex: 'address', render: (v: string) => singleLine(v) },
    {
      title: 'عملیات',
      key: 'actions',
      width: 140,
      fixed: 'end',
      render: (_value, row) => {
        if (!canAct(row.statusId)) return '—';
        const active = row.statusId === BRANCH_STATUS.ACTIVE;
        return (
          <div className="flex items-center gap-2">
            <Tooltip title="ویرایش شعبه">
              <Button
                variant="outline"
                size="small"
                icon={<EditOutlined />}
                aria-label="ویرایش شعبه"
                onClick={() => openEdit(row.id)}
              />
            </Tooltip>
            <Tooltip title={active ? 'غیرفعال‌سازی شعبه' : 'فعال‌سازی شعبه'}>
              <span>
                <Switch
                  size="small"
                  checked={active}
                  loading={togglingId === row.id}
                  onChange={() => toggleStatus(row)}
                  aria-label={active ? 'غیرفعال‌سازی شعبه' : 'فعال‌سازی شعبه'}
                />
              </span>
            </Tooltip>
            <Tooltip title="حذف شعبه">
              <Button
                variant="danger"
                size="small"
                icon={<DeleteOutlined />}
                aria-label="حذف شعبه"
                onClick={() => confirmDelete(row)}
              />
            </Tooltip>
          </div>
        );
      },
    },
  ];

  return (
    <>
      <Table<Branch>
        fill
        columns={columns}
        dataSource={data?.items}
        rowKey="id"
        loading={isFetching}
        error={isError}
        onRetry={() => void refetch()}
        locale={{ emptyText: 'شعبه‌ای یافت نشد.' }}
        pagination={{
          current: page,
          pageSize,
          total: data?.total ?? data?.totalCount,
          onChange: onPageChange,
        }}
      />
      <BranchFormModal open={createOpen} branchId={null} onClose={onCreateClose} />
      <BranchFormModal
        open={editOpen}
        branchId={editingId}
        onClose={() => {
          setEditOpen(false);
          setEditingId(null);
        }}
      />
    </>
  );
};
