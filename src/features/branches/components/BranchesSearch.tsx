import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';

import { Form, FormItem } from '@/component/form';
import { SelectInput, TextInput } from '@/component/input';
import { QUERY_KEYS } from '@/constant/queryKeys';
import { useQueryParams } from '@/hooks/useQueryParams';
import { toEnglishDigits } from '@/utils/date';
import { normalizeLetters } from '@/utils/inputRules';
import { removeEmpty } from '@/utils/object';

import { getBranchStatuses } from '../api';
import { type BranchFilters } from '../types';
import { branchCodeRule } from '../validation';

const FILTER_KEYS = ['code', 'name', 'statusId'] as const;

export const BranchesSearch = () => {
  const [form] = Form.useForm<BranchFilters>();
  const { params } = useQueryParams();
  const [searchDisabled, setSearchDisabled] = useState(true);
  const resetDisabled = FILTER_KEYS.every((key) => !params[key]);

  const syncSearchDisabled = () => {
    const values = form.getFieldsValue(true) as BranchFilters;
    const empty = Object.keys(removeEmpty(values)).length === 0;
    const hasError = form.getFieldsError().some((field) => field.errors.length > 0);
    setSearchDisabled(empty || hasError);
  };

  useEffect(() => {
    void form.validateFields({ validateOnly: true }).finally(syncSearchDisabled);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form]);

  const {
    data: statuses,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: QUERY_KEYS.BRANCHES.STATUSES,
    queryFn: getBranchStatuses,
    staleTime: Infinity,
  });

  return (
    <Form<BranchFilters>
      form={form}
      layout="inline"
      searchDisabled={searchDisabled}
      resetDisabled={resetDisabled}
      onValuesChange={() => {
        void form.validateFields({ validateOnly: true }).finally(syncSearchDisabled);
      }}
      parseQuery={(query) => ({
        ...query,
        statusId: query.statusId
          ? (Number(query.statusId) as BranchFilters['statusId'])
          : undefined,
      })}
    >
      <FormItem name="code" label="کد شعبه" normalize={toEnglishDigits} rules={[branchCodeRule]}>
        <TextInput placeholder="کد شعبه" maxLength={10} />
      </FormItem>
      <FormItem name="name" label="نام شعبه" normalize={normalizeLetters}>
        <TextInput placeholder="نام شعبه" maxLength={50} />
      </FormItem>
      <FormItem name="statusId" label="وضعیت">
        <SelectInput
          allowClear
          placeholder="انتخاب وضعیت"
          loading={isFetching}
          onRetry={() => void refetch()}
          options={(statuses ?? []).map((item) => ({ value: item.id, label: item.title }))}
        />
      </FormItem>
    </Form>
  );
};
