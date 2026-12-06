/** مرحله پس از تأیید اعتبار (مقادیر بک‌اند facility — نگه داشته‌شده برای کامپوننت مشترک) */
export type PostApprovalStage = 1 | 2 | 3 | 4 | 5;

/** نتیجه تصمیم گروهی */
export interface DecisionResult {
  processed?: number;
  skipped?: { requestId?: number; reason?: string }[];
}
