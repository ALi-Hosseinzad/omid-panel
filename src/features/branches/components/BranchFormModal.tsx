import { descriptionHint, descriptionRule, normalizeLetters } from '@/utils/inputRules';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { isAxiosError } from 'axios';
import { useEffect, useMemo } from 'react';

import { Form, FormItem } from '@/component/form';
import { SelectInput, TextAreaInput, TextInput } from '@/component/input';
import { FormModal } from '@/component/modal';
import { QUERY_KEYS } from '@/constant/queryKeys';
import { getErrorMessage } from '@/services/http/errorHandler';
import { type ApiErrorBody } from '@/types/common';
import { toEnglishDigits } from '@/utils/date';

import {
  createBranch,
  getBranch,
  getBranchLookup,
  getBranchStatuses,
  getCities,
  getProvinces,
  updateBranch,
} from '../api';
import { BRANCH_STATUS, type Branch, type BranchPayload } from '../types';
import {
  branchAddressRule,
  branchCodeRule,
  branchNameRule,
  branchPhoneRule,
  postalCodeRule,
} from '../validation';

interface BranchFormModalProps {
  open: boolean;
  branchId?: number | null;
  onClose: () => void;
}

const toFormValues = (branch: Branch): BranchPayload => ({
  name: normalizeLetters(branch.name),
  code: toEnglishDigits(branch.code),
  provinceId: branch.provinceId,
  cityId: branch.cityId,
  address: branch.address,
  phone: toEnglishDigits(branch.phone),
  postalCode: toEnglishDigits(branch.postalCode),
  description: branch.description ?? '',
  statusId: branch.statusId,
  mergeTargetBranchId: branch.mergeTargetBranchId ?? undefined,
});

const SAVE_CONFIG = { successToast: true, onError: { 409: () => undefined } };

export const BranchFormModal = ({ open, branchId, onClose }: BranchFormModalProps) => {
  const [form] = Form.useForm<BranchPayload>();
  const queryClient = useQueryClient();
  const isEdit = Boolean(branchId);
  const provinceId = Form.useWatch('provinceId', form);
  const statusId = Form.useWatch('statusId', form);
  const showMergeTarget = isEdit && statusId === BRANCH_STATUS.MERGED;

  const { data: detail, isFetching } = useQuery({
    queryKey: QUERY_KEYS.BRANCHES.DETAIL(branchId ?? 0),
    queryFn: () => getBranch(branchId ?? 0),
    enabled: open && isEdit,
  });

  const {
    data: provinces,
    isFetching: provincesLoading,
    refetch: refetchProvinces,
  } = useQuery({
    queryKey: QUERY_KEYS.BRANCHES.PROVINCES,
    queryFn: getProvinces,
    enabled: open,
    staleTime: Infinity,
  });

  const {
    data: cities,
    isFetching: citiesLoading,
    refetch: refetchCities,
  } = useQuery({
    queryKey: QUERY_KEYS.BRANCHES.CITIES(provinceId ?? 0),
    queryFn: () => getCities(provinceId ?? 0),
    enabled: open && Boolean(provinceId),
  });

  const {
    data: statuses,
    isFetching: statusesLoading,
    refetch: refetchStatuses,
  } = useQuery({
    queryKey: QUERY_KEYS.BRANCHES.STATUSES,
    queryFn: getBranchStatuses,
    enabled: open && isEdit,
    staleTime: Infinity,
  });

  const {
    data: lookup,
    isFetching: lookupLoading,
    refetch: refetchLookup,
  } = useQuery({
    queryKey: QUERY_KEYS.BRANCHES.LOOKUP,
    queryFn: getBranchLookup,
    enabled: open && showMergeTarget,
  });

  useEffect(() => {
    if (!open || !isEdit) return;
    if (statusId !== BRANCH_STATUS.MERGED) {
      form.setFieldValue('mergeTargetBranchId', undefined);
    }
  }, [statusId, form, open, isEdit]);

  const { mutateAsync } = useMutation({
    mutationFn: async (values: BranchPayload) => {
      if (!isEdit) {
        return createBranch(
          { ...values, statusId: BRANCH_STATUS.ACTIVE, mergeTargetBranchId: null },
          SAVE_CONFIG,
        );
      }
      return updateBranch(
        branchId!,
        {
          ...values,
          mergeTargetBranchId:
            values.statusId === BRANCH_STATUS.MERGED ? values.mergeTargetBranchId : null,
        },
        SAVE_CONFIG,
      );
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: QUERY_KEYS.BRANCHES.ALL });
      void queryClient.invalidateQueries({ queryKey: QUERY_KEYS.BRANCHES.LOOKUP });
    },
    onError: (error) => {
      if (isAxiosError<ApiErrorBody>(error) && error.response?.status === 409) {
        form.setFields([
          {
            name: 'code',
            errors: error.response.data.error?.validationErrors?.code ?? [
              getErrorMessage(error, ''),
            ],
          },
        ]);
      }
    },
  });

  const initialValues = useMemo(
    () => (isEdit && detail ? toFormValues(detail) : undefined),
    [isEdit, detail],
  );

  const mergeOptions = (lookup ?? [])
    .filter((item) => item.id !== branchId)
    .map((item) => ({
      value: item.id,
      label: `${item.name} (${toEnglishDigits(item.code)})`,
    }));

  return (
    <FormModal<BranchPayload>
      form={form}
      title={isEdit ? 'ویرایش شعبه' : 'افزودن شعبه'}
      okText={isEdit ? 'ذخیره تغییرات' : 'ثبت شعبه'}
      open={open}
      loading={isEdit && isFetching}
      columns={2}
      initialValues={initialValues}
      onCancel={onClose}
      onSubmit={(values) => mutateAsync(values)}
    >
      <FormItem
        name="name"
        label="نام شعبه"
        required
        rules={[branchNameRule]}
        normalize={normalizeLetters}
      >
        <TextInput maxLength={50} />
      </FormItem>
      <FormItem
        name="code"
        label="کد شعبه"
        required
        rules={[branchCodeRule]}
        normalize={toEnglishDigits}
      >
        <TextInput maxLength={10} />
      </FormItem>
      <FormItem name="provinceId" label="استان" required>
        <SelectInput
          placeholder="انتخاب استان"
          loading={provincesLoading}
          onRetry={() => void refetchProvinces()}
          options={(provinces ?? []).map((item) => ({ value: item.id, label: item.title }))}
          onChange={() => form.setFieldValue('cityId', undefined)}
        />
      </FormItem>
      <FormItem name="cityId" label="شهر" required>
        <SelectInput
          placeholder={provinceId ? 'انتخاب شهر' : 'ابتدا استان را انتخاب کنید'}
          disabled={!provinceId}
          loading={citiesLoading}
          onRetry={() => void refetchCities()}
          options={(cities ?? []).map((item) => ({ value: item.id, label: item.title }))}
        />
      </FormItem>
      <FormItem
        name="phone"
        label="شماره تلفن"
        required
        rules={[branchPhoneRule]}
        normalize={toEnglishDigits}
      >
        <TextInput maxLength={11} />
      </FormItem>
      <FormItem
        name="postalCode"
        label="کد پستی"
        required
        rules={[postalCodeRule]}
        normalize={toEnglishDigits}
      >
        <TextInput maxLength={10} />
      </FormItem>
      <FormItem
        name="address"
        label="آدرس"
        required
        rules={[branchAddressRule]}
        className="md:col-span-2"
      >
        <TextAreaInput maxLength={200} rows={3} />
      </FormItem>
      <FormItem
        name="description"
        label="توضیحات"
        required
        normalize={normalizeLetters}
        extra={descriptionHint}
        rules={[descriptionRule, { whitespace: true, message: 'توضیحات الزامی است.' }]}
        className="md:col-span-2"
      >
        <TextAreaInput maxLength={300} />
      </FormItem>
      {isEdit && (
        <FormItem name="statusId" label="وضعیت" required>
          <SelectInput
            placeholder="انتخاب وضعیت"
            loading={statusesLoading}
            onRetry={() => void refetchStatuses()}
            options={(statuses ?? [])
              .filter((item) => item.id !== BRANCH_STATUS.DELETED)
              .map((item) => ({ value: item.id, label: item.title }))}
          />
        </FormItem>
      )}
      {showMergeTarget && (
        <FormItem
          name="mergeTargetBranchId"
          label="شعبه مقصد ادغام"
          required
          requiredMessage="انتخاب شعبه مقصد ادغام الزامی است."
        >
          <SelectInput
            placeholder="انتخاب شعبه"
            loading={lookupLoading}
            onRetry={() => void refetchLookup()}
            options={mergeOptions}
          />
        </FormItem>
      )}
    </FormModal>
  );
};
