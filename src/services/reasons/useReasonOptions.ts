/** نوع دلیل بک‌اند (Lookups/Enums → reasonType) */
export const REASON_TYPE = {
  CONTRACT_CANCEL: 1,
  LOAN_REJECT: 2,
  REMOTE_GRANT_DENIED: 3,
  LOAN_CANCEL: 4,
  PERSONNEL_REJECT: 5,
  DOCUMENT_TYPE: 6,
} as const;

export type ReasonType = (typeof REASON_TYPE)[keyof typeof REASON_TYPE];

/**
 * گزینه‌های کشویی دلایل.
 * تا اتصال مجدد اطلاعات پایه، لیست خالی برمی‌گردد؛ امضای هوک برای کامپوننت‌ها ثابت می‌ماند.
 */
export const useReasonOptions = (
  _type: ReasonType,
  schemeId: number | undefined,
  enabled = true,
) => {
  const isEnabled = enabled && Boolean(schemeId);
  return {
    options: [] as { value: number; label: string }[],
    isPending: false,
    selectProps: {
      loading: false,
      onRetry: () => undefined,
    },
    /** برای سازگاری با کد قبلی که isEnabled را چک می‌کرد */
    _isEnabled: isEnabled,
  };
};
