import { CheckCircleOutlined, EditOutlined, PlusOutlined, StopOutlined } from '@ant-design/icons';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { App } from 'antd';
import { type ColumnsType } from 'antd/es/table';
import { useState } from 'react';
import { toast } from 'sonner';

import { Button } from '@/component/button';
import { PanelCard } from '@/component/card';
import { Table, usePaging } from '@/component/table';
import { QUERY_KEYS } from '@/constant/queryKeys';
import { useFetchBeforeOpen } from '@/hooks';
import { toPersianDigits } from '@/utils/date';

import { getUser, getUsers, setUserActive } from '../api';
import { type User } from '../types';

import { UserFormModal } from './UserFormModal';

const displayUserNumber = (value?: string | null) => (value ? toPersianDigits(value) : '—');

export const UsersTable = () => {
  const { page, pageSize, onPageChange } = usePaging();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const queryClient = useQueryClient();
  const { modal } = App.useApp();

  const { data, isFetching, isError, refetch } = useQuery({
    queryKey: QUERY_KEYS.USERS.LIST(page, pageSize),
    queryFn: () => getUsers({ page, pageSize: pageSize }),
  });

  const { mutate: changeActive } = useMutation({
    mutationFn: ({ id, isActive }: { id: string; isActive: boolean }) =>
      setUserActive(id, isActive),
    onSuccess: (_data, { isActive }) => {
      void queryClient.invalidateQueries({ queryKey: QUERY_KEYS.USERS.ALL });
      toast.success(isActive ? 'کاربر فعال شد.' : 'کاربر غیرفعال شد.');
    },
  });

  const openModal = (id: string | null) => {
    setEditingId(id);
    setModalOpen(true);
  };

  const details = useFetchBeforeOpen<string>();

  /** ویرایش: جزئیات کاربر اول گرفته می‌شود؛ با خطا مودال باز نمی‌شود */
  const openEdit = (id: string) =>
    void details.open(
      id,
      (client) =>
        client.fetchQuery({
          queryKey: QUERY_KEYS.USERS.DETAIL(id),
          queryFn: () => getUser(id),
        }),
      () => openModal(id),
    );

  const confirmToggle = (user: User) => {
    const action = user.isActive ? 'غیرفعال‌سازی' : 'فعال‌سازی';
    modal.confirm({
      title: `${action} کاربر «${user.fullName}»`,
      content: user.isActive
        ? `کاربر با نام کاربری «${user.userName}» دیگر امکان ورود به سامانه را ندارد.`
        : `کاربر با نام کاربری «${user.userName}» دوباره امکان ورود به سامانه را پیدا می‌کند.`,
      okText: action,
      okButtonProps: { danger: user.isActive },
      cancelText: 'انصراف',
      onOk: () => changeActive({ id: user.id, isActive: !user.isActive }),
    });
  };

  const columns: ColumnsType<User> = [
    { title: 'نام کاربری', dataIndex: 'userName' },
    { title: 'نام و نام خانوادگی', dataIndex: 'fullName' },
    { title: 'کد کاربر', dataIndex: 'userCode', render: (v: string) => toPersianDigits(v) },
    { title: 'شماره موبایل', dataIndex: 'mobileNumber', render: displayUserNumber },
    { title: 'کد ملی', dataIndex: 'nationalCode', render: displayUserNumber },
    { title: 'شعبه', dataIndex: 'branchName' },
    { title: 'کد شعبه', dataIndex: 'branchCode', render: (v: string) => toPersianDigits(v) },
    {
      title: 'عملیات',
      key: 'actions',
      render: (_value, row) => (
        <div className="flex gap-1.5">
          <Button
            variant="outline"
            size="small"
            icon={<EditOutlined />}
            loading={details.loadingKey === row.id}
            onClick={() => openEdit(row.id)}
          >
            ویرایش
          </Button>
          <Button
            variant="secondary"
            size="small"
            icon={row.isActive ? <StopOutlined /> : <CheckCircleOutlined />}
            onClick={() => confirmToggle(row)}
          >
            {row.isActive ? 'غیرفعال‌سازی' : 'فعال‌سازی'}
          </Button>
        </div>
      ),
    },
  ];

  return (
    <PanelCard
      title="فهرست کاربران"
      subtitle="برای هر شعبه یک کاربر با نام کاربری و رمز عبور مجزا تعریف کنید. نام و کد شعبه هنگام ثبت شرکت به‌عنوان «ثبت‌کننده» ذخیره می‌شود."
      extra={
        <Button
          variant="outline"
          size="small"
          icon={<PlusOutlined />}
          onClick={() => openModal(null)}
        >
          افزودن کاربر
        </Button>
      }
    >
      <Table<User>
        columns={columns}
        dataSource={data?.items}
        loading={isFetching}
        error={isError}
        onRetry={() => void refetch()}
        locale={{ emptyText: 'کاربری ثبت نشده است.' }}
        pagination={{
          current: page,
          pageSize: pageSize,
          total: data?.total,
          onChange: onPageChange,
        }}
      />
      <UserFormModal open={modalOpen} userId={editingId} onClose={() => setModalOpen(false)} />
    </PanelCard>
  );
};
