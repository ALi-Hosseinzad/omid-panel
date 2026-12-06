import { Table as AntTable, type TableProps as AntTableProps } from 'antd';
import { type ColumnsType } from 'antd/es/table';
import { useEffect, useMemo, useRef, useState } from 'react';

import { toPersianDigits } from '@/utils/date';

import { Retry } from '../retry';

import { TablePagination } from './TablePagination';
import { type TablePaginationConfig, useTablePagination } from './useTablePagination';

export interface TableProps<T> extends Omit<AntTableProps<T>, 'pagination'> {
  /** پیش‌فرض غیرفعال؛ با `true` یا آبجکت تنظیمات فعال می‌شود */
  pagination?: boolean | TablePaginationConfig;
  /** ستون «ردیف» در ابتدای جدول (پیش‌فرض فعال) */
  showRowNumber?: boolean;
  /** خطای سرویس دیتای جدول؛ به‌جای جدول خالی، تلاش مجدد نمایش داده می‌شود */
  error?: boolean;
  /** فراخوانی دوباره سرویس (همراه با error) */
  onRetry?: () => void;
  /**
   * پر کردن ارتفاع والد: فقط بدنه جدول اسکرول می‌شود و پجینیشن پایین همیشه دیده می‌شود.
   * والد باید ارتفاع محدود داشته باشد (`flex-1 min-h-0` / `h-full`).
   */
  fill?: boolean;
}

const EMPTY: never[] = [];

/**
 * ارتفاع بدنه پیش‌فرض: ۱۰ سطر جدول کاربران (هر سطر ~۵۷px)؛ بیشتر از آن اسکرول داخلی با هدر چسبان.
 * ملاک پیکسل است، نه تعداد سطر؛ سطرهای بلندتر (مثلاً با ورودی) کمتر از ۱۰ سطر جا می‌گیرند.
 */
const BODY_HEIGHT = 570;
/** تقریبی ارتفاع هدر antd size=middle برای کم کردن از ارتفاع ظرف در حالت fill */
const TABLE_HEADER_HEIGHT = 47;

/**
 * جدول پایه — پشتیبانی از اسکرول افقی/عمودی، expandable، rowSelection، هدر چندسطحی (children در columns)
 * و پجینیشن اختصاصی زیر جدول.
 */
export const Table = <T extends object>({
  pagination = false,
  showRowNumber = true,
  dataSource = EMPTY,
  columns = EMPTY,
  scroll,
  size = 'middle',
  className,
  rowKey = 'id',
  error = false,
  onRetry,
  fill = false,
  ...rest
}: TableProps<T>) => {
  const page = useTablePagination(pagination, dataSource);
  const bodyRef = useRef<HTMLDivElement>(null);
  const [fillBodyHeight, setFillBodyHeight] = useState(BODY_HEIGHT);

  useEffect(() => {
    if (!fill || !bodyRef.current) return;
    const node = bodyRef.current;
    const update = () => {
      const height = node.getBoundingClientRect().height;
      setFillBodyHeight(Math.max(120, Math.floor(height - TABLE_HEADER_HEIGHT)));
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(node);
    return () => observer.disconnect();
  }, [fill]);

  const mergedColumns = useMemo<ColumnsType<T>>(() => {
    if (!showRowNumber) return columns;
    const rowNumberColumn: ColumnsType<T>[number] = {
      title: 'ردیف',
      key: '__row_number',
      width: 64,
      align: 'center',
      fixed: 'start',
      render: (_value, _record, index) => toPersianDigits(page.offset + index + 1),
    };
    return [rowNumberColumn, ...columns];
  }, [showRowNumber, columns, page.offset]);

  if (error && onRetry) return <Retry loading={Boolean(rest.loading)} onRetry={onRetry} />;

  const bodyHeight = fill ? fillBodyHeight : BODY_HEIGHT;

  return (
    <div className={fill ? 'flex h-full min-h-0 w-full flex-col' : 'w-full'}>
      <div ref={bodyRef} className={fill ? 'min-h-0 flex-1 overflow-hidden' : undefined}>
        <AntTable<T>
          className={['omid-table', className].filter(Boolean).join(' ')}
          rowKey={rowKey}
          size={size}
          columns={mergedColumns}
          dataSource={page.pageData}
          pagination={false}
          scroll={{ x: 'max-content', y: bodyHeight, ...scroll }}
          {...rest}
        />
      </div>
      {page.config && (
        <div className={fill ? 'shrink-0' : undefined}>
          <TablePagination
            current={page.current}
            pageSize={page.pageSize}
            total={page.total}
            showTotal={page.config.showTotal}
            showSizeChanger={page.config.showSizeChanger}
            pageSizeOptions={page.config.pageSizeOptions}
            disabled={page.config.disabled ?? Boolean(rest.loading)}
            onChange={page.onChange}
          />
        </div>
      )}
    </div>
  );
};
