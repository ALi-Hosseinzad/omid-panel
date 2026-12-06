import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';

import { Form, FormItem } from '@/component/form';
import { SelectInput, TextInput } from '@/component/input';
import { QUERY_KEYS } from '@/constant/queryKeys';
import { useQueryParams } from '@/hooks/useQueryParams';
import { toEnglishDigits } from '@/utils/date';
import { removeEmpty } from '@/utils/object';

import { getFacilityTypes } from '../api';
import { type FacilityContractFilters } from '../types';
import {
  branchCodeSearchRule,
  facilityNumberRule,
  optionalMobileRule,
  optionalNationalCodeRule,
} from '../validation';

const FILTER_KEYS = [
  'facilityTypeId',
  'facilityNumber',
  'branchCode',
  'nationalCode',
  'mobile',
] as const;

/** جستجوی قراردادهای تسهیلات — مقادیر در کوئری آدرس نوشته می‌شوند */
export const FacilityContractsSearch = () => {
  const [form] = Form.useForm<FacilityContractFilters>();
  const { params } = useQueryParams();
  const [searchDisabled, setSearchDisabled] = useState(true);
  /** حذف جستجو فقط وقتی حداقل یک فیلتر در آدرس اعمال شده باشد */
  const resetDisabled = FILTER_KEYS.every((key) => !params[key]);

  const syncSearchDisabled = () => {
    const values = form.getFieldsValue(true) as FacilityContractFilters;
    const empty = Object.keys(removeEmpty(values)).length === 0;
    const hasError = form.getFieldsError().some((field) => field.errors.length > 0);
    setSearchDisabled(empty || hasError);
  };

  // بعد از hydrate کوئری آدرس و هر تغییر مقدار
  useEffect(() => {
    void form.validateFields({ validateOnly: true }).finally(syncSearchDisabled);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form]);

  const {
    data: types,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: QUERY_KEYS.FACILITY_CONTRACTS.TYPES,
    queryFn: getFacilityTypes,
    staleTime: Infinity,
  });

  return (
    <Form<FacilityContractFilters>
      form={form}
      layout="inline"
      searchDisabled={searchDisabled}
      resetDisabled={resetDisabled}
      onValuesChange={() => {
        void form.validateFields({ validateOnly: true }).finally(syncSearchDisabled);
      }}
      parseQuery={(params) => ({
        ...params,
        facilityTypeId: params.facilityTypeId ? Number(params.facilityTypeId) : undefined,
      })}
    >
      <FormItem name="facilityTypeId" label="نوع تسهیلات">
        <SelectInput
          allowClear
          placeholder="انتخاب نوع"
          loading={isFetching}
          onRetry={() => void refetch()}
          options={(types ?? []).map((item) => ({ value: item.id, label: item.title }))}
        />
      </FormItem>
      <FormItem
        name="facilityNumber"
        label="شماره تسهیلات"
        normalize={toEnglishDigits}
        rules={[facilityNumberRule]}
      >
        <TextInput placeholder="شماره تسهیلات" maxLength={20} />
      </FormItem>
      <FormItem
        name="branchCode"
        label="کد شعبه"
        normalize={toEnglishDigits}
        rules={[branchCodeSearchRule]}
      >
        <TextInput placeholder="کد شعبه" maxLength={10} />
      </FormItem>
      <FormItem
        name="nationalCode"
        label="کد ملی"
        normalize={toEnglishDigits}
        rules={[optionalNationalCodeRule]}
      >
        <TextInput placeholder="کد ملی" maxLength={10} />
      </FormItem>
      <FormItem
        name="mobile"
        label="موبایل"
        normalize={toEnglishDigits}
        rules={[optionalMobileRule]}
      >
        <TextInput placeholder="شماره موبایل" maxLength={11} />
      </FormItem>
    </Form>
  );
};
