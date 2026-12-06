import heroImage from '@/assets/images/home-hero.svg';
import { env } from '@/config/env';

/** صفحه خانه */
export const HomePage = () => (
  <section className="h-full overflow-auto rounded-[28px] border border-line shadow-panel">
    <img src={heroImage} alt={env.appTitle} className="block h-auto w-full" />
    <div className="bg-panel px-8 py-5 max-sm:px-4">
      <h2 className="m-0 text-[20px] font-extrabold text-heading max-sm:text-base">
        {env.appTitle}
      </h2>
      <p className="m-0 mt-1 text-[13.5px] text-ink-soft max-sm:text-xs">پنل مدیریت سامانه امید</p>
    </div>
  </section>
);
