import { useCallback } from 'react';

interface EnumItem {
  value?: number;
  title?: string;
  requiresReason?: boolean;
}

type EnumCatalog = Partial<Record<string, EnumItem[]>>;

/**
 * عنوان enumهای بک‌اند.
 * تا اتصال مجدد Lookups، کاتالوگ خالی است و عنوان «—» برمی‌گردد؛ API کامپوننت‌ها ثابت می‌ماند.
 */
export const useEnums = () => {
  // as لازم است تا `= undefined` نوع را به never محدود نکند
  const data = undefined as EnumCatalog | undefined;
  const isPending = false;
  const isFetching = false;
  const refetch = async () => undefined;

  /** عنوان یک مقدار؛ اگر هنوز نیامده یا ناشناخته باشد «—» */
  const title = useCallback(
    (key: string, value?: number | null) => {
      const items = data?.[key];
      return items?.find((item) => item.value === value)?.title ?? '—';
    },
    [data],
  );

  /** گزینه‌های سلکت برای یک enum */
  const options = useCallback(
    (key: string) => {
      const items = data?.[key] ?? [];
      return items.map((item) => ({ value: item.value ?? 0, label: item.title ?? '' }));
    },
    [data],
  );

  /** آیا انتخاب این مقدار دلیل لازم دارد؟ */
  const requiresReason = useCallback(
    (key: string, value?: number | null) => {
      const items = data?.[key];
      return Boolean(items?.find((item) => item.value === value)?.requiresReason);
    },
    [data],
  );

  const selectProps = { loading: isFetching, onRetry: () => void refetch() };

  return { catalog: data, isPending, title, options, requiresReason, selectProps };
};
