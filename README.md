# پنل امید (omid-panel)

پنل مدیریتی **سامانه امید** — راست‌چین، با تم روشن/تیره.

## اجرا

```bash
npm install
npm run dev          # محیط development  (https://localhost:3005)
npm run dev:stage    # محیط staging
npm run build        # بیلد production
npm run build:stage  # بیلد staging
```

> سرور توسعه با `HTTPS=true` در `.env.development` روی `https://localhost:3005` و گواهی self-signed (plugin-basic-ssl) اجرا می‌شود؛
> بار اول مرورگر هشدار گواهی می‌دهد که باید تأیید شود. https فقط روی `vite` (serve) اعمال می‌شود و روی build اثری ندارد.
> پورت با متغیر `PORT` قابل تغییر است (پیش‌فرض ۳۰۰۵).
> بیلد production با terser فشرده می‌شود و `console` و `debugger` حذف می‌شوند؛ بقیه محیط‌ها sourcemap دارند.

ماک فقط در محیط **development** فعال است (`VITE_ENABLE_MOCK=true` در `.env.development`)؛ staging و production مستقیم به سرور وصل می‌شوند. ماک مستقیماً روی axios وصل است و به Service Worker نیاز ندارد. کاربر نمونه: `admin / admin` یا `branch / branch`.

| فرمان                       | کار                                                    |
| --------------------------- | ------------------------------------------------------ |
| `npm run lint` / `lint:fix` | ESLint (TypeScript، React، Hooks، Sonar، قوانین SOLID) |
| `npm run format`            | Prettier                                               |
| `npm run typecheck`         | بررسی تایپ‌ها                                          |
| `npm test` / `test:run`     | Vitest                                                 |
| `npm run test:e2e`          | Playwright                                             |

قبل از هر کامیت، Husky و lint-staged روی فایل‌های stage‌شده lint و format اجرا می‌کنند.
همه فایل‌ها با پایان خط **LF** هستند (`.gitattributes` و `.editorconfig`).

## محیط‌ها

فایل‌های `.env.development`، `.env.staging` و `.env.production`:

| متغیر               | توضیح                                                                      |
| ------------------- | -------------------------------------------------------------------------- |
| `VITE_API_BASE_URL` | ریشه‌ی آدرس API (بدون `/gateway`؛ پیشوند سرویس‌ها طبق swagger در مسیر است) |
| `VITE_API_TIMEOUT`  | تایم‌اوت درخواست (ms)                                                      |
| `VITE_ENABLE_MOCK`  | فعال بودن ماک MSW                                                          |
| `VITE_APP_TITLE`    | عنوان سامانه                                                               |

## ساختار پوشه‌ها

```
src/
├─ app/            راه‌اندازی اپ: providers (تم، Query، ErrorBoundary، Toaster) و router
├─ assets/         عکس‌ها و آیکون‌های خاص
├─ component/      همه کامپوننت‌های پایه + layout
├─ constant/       ثابت‌ها: routes، menu، endpoints، queryKeys و mock/
├─ store/          استورهای Zustand (auth، profile، theme)
├─ features/       بخش‌های پروژه (auth، home، users، not-found)
├─ services/http/  axios، interceptor، هندلر خطا، توابع پایه درخواست
├─ hooks/          useQueryParams، usePrint، useChartTheme
├─ utils/          تاریخ جلالی، مبلغ، اکسل
├─ theme/          پالت رنگ (لایت/دارک)، توکن‌های antd، تایپوگرافی
├─ styles/         CSS اصلی (لایه‌بندی Tailwind و antd)
├─ config/         خواندن env
├─ types/          تایپ‌های عمومی
└─ test/           setup تست و handlerهای MSW
```

## نکات کلیدی

### HTTP و مدیریت خطا

```ts
import { http } from '@/services/http';

http.get<User[]>('/users');
http.post<User, CreateUser>('/users', body);
http.upload('/files', { file });
http.download('/reports/1', 'report.xlsx');

http.get('/users/1', {
  onError: {
    404: () => navigate('/users'),
    network: () => toast.error('اینترنت قطع است'),
  },
});
http.get('/ping', { silent: true });
```

رفتارهای پیش‌فرض در `services/http/errorHandler.ts` هستند (مثلاً ۴۰۱ = خروج از حساب).

همه پاسخ‌های بک‌اند در قالب `{ data, statusCode, message, isSuccess }` هستند.
هدرهای ثابت و توکن (`Authorization: Bearer`) در `services/http/client.ts` اضافه می‌شوند.

### OpenAPI

فایل سوئگر هویت در `openapi/identity.json` است. بعد از هر نسخه جدید:

| فرمان                  | کار                                                                  |
| ---------------------- | -------------------------------------------------------------------- |
| `npm run api:diff`     | سرویس‌های اضافه‌شده، حذف‌شده و تغییرکرده                             |
| `npm run api:generate` | تولید سرویس‌ها، هوک‌های React Query و ماک MSW در `src/api/generated` |
| `npm run api:unused`   | سرویس‌های تولیدشده‌ای که هنوز در UI استفاده نشده‌اند                 |
| `npm run api:check`    | تولید دوباره و خطا در صورت اختلاف با کد کامیت‌شده (برای CI)          |

### احراز هویت و منو

فقط `useAuthStore` با کوکی `omid_token` کار می‌کند.
سایدبار از سرویس منوی بک‌اند (`Authentication/MainMenu`) ساخته می‌شود.
نمونه پاسخ: `docs/api/main-menu.response.json`.

### ارقام فارسی

فونت «Omid Digits» فقط برای کاراکترهای 0 تا 9؛ مقدار ارسالی به API انگلیسی می‌ماند.
