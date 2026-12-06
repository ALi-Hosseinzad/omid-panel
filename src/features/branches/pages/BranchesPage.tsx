import { PlusOutlined } from '@ant-design/icons';
import { useState } from 'react';

import { Button } from '@/component/button';
import { PanelCard } from '@/component/card';
import { useQueryParams } from '@/hooks/useQueryParams';

import { BranchesSearch, BranchesTable } from '../components';
import { type BranchFilters, type BranchStatusId } from '../types';

export const BranchesPage = () => {
  const { params } = useQueryParams();
  const [createOpen, setCreateOpen] = useState(false);
  const filters: BranchFilters = {
    code: params.code,
    name: params.name,
    statusId: params.statusId ? (Number(params.statusId) as BranchStatusId) : undefined,
  };

  return (
    <PanelCard
      title="فهرست شعب"
      subtitle="مدیریت شعب، وضعیت و ادغام"
      className="mb-0 flex h-full min-h-0 flex-col overflow-hidden"
      bodyClassName="flex min-h-0 flex-1 flex-col gap-3 overflow-hidden"
      extra={
        <Button
          variant="outline"
          size="small"
          icon={<PlusOutlined />}
          onClick={() => setCreateOpen(true)}
        >
          افزودن شعبه
        </Button>
      }
    >
      <div className="shrink-0">
        <BranchesSearch />
      </div>
      <div className="min-h-0 flex-1 overflow-hidden">
        <BranchesTable
          key={JSON.stringify(filters)}
          filters={filters}
          createOpen={createOpen}
          onCreateClose={() => setCreateOpen(false)}
        />
      </div>
    </PanelCard>
  );
};
