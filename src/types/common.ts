export type Nullable<T> = T | null;

export interface ApiError {
  category?: number;
  code?: string | null;
  message?: string | null;
  validationErrors?: Record<string, string[]> | null;
}

/** قالب همه پاسخ‌های بک‌اند (موفق و خطا) */
export interface ApiResponse<T> {
  data: T;
  statusCode: number;
  message?: string | null;
  /** در پاسخ موفق null است */
  error?: ApiError | null;
  isSuccess: boolean;
  timestampUtc?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total?: number;
  totalCount?: number;
  page: number;
  pageSize: number;
}

/** بدنه پاسخ خطا: همان قالب پاسخ‌ها؛ پیام خطا از `error.message` خوانده می‌شود */
export type ApiErrorBody = Partial<ApiResponse<unknown>>;

/** فایل قبلی سرور (برای نمایش در ورودی فایل) */
export interface UploadedFile {
  id: string;
  name: string;
}

export interface PageParams {
  page: number;
  pageSize: number;
}
