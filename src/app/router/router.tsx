import { Suspense } from 'react';
import { createBrowserRouter } from 'react-router';

import { MainLayout } from '@/component/layout';
import { FullPageLoading } from '@/component/loading';
import { ROUTES } from '@/constant/routes';

import { GuestRoute } from './GuestRoute';
import { lazyPage } from './lazyPage';
import { ProtectedRoute } from './ProtectedRoute';

// همه صفحات به‌صورت lazy لود می‌شوند؛ Suspense در لی‌اوت‌ها اسکلتون نمایش می‌دهد
const LoginFlow = lazyPage(() => import('@/features/auth/LoginFlow'), 'LoginFlow');
const NotFoundPage = lazyPage(
  () => import('@/features/not-found/pages/NotFoundPage'),
  'NotFoundPage',
);
const HomePage = lazyPage(() => import('@/features/home/pages/HomePage'), 'HomePage');
const UsersPage = lazyPage(() => import('@/features/users/pages/UsersPage'), 'UsersPage');
const FacilityContractsPage = lazyPage(
  () => import('@/features/facility-contracts/pages/FacilityContractsPage'),
  'FacilityContractsPage',
);
const BranchesPage = lazyPage(
  () => import('@/features/branches/pages/BranchesPage'),
  'BranchesPage',
);

export const router = createBrowserRouter([
  {
    path: ROUTES.LOGIN,
    element: (
      <GuestRoute>
        <Suspense fallback={<FullPageLoading />}>
          <LoginFlow />
        </Suspense>
      </GuestRoute>
    ),
  },
  {
    element: (
      <ProtectedRoute>
        <MainLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <HomePage /> },
      { path: ROUTES.BRANCHES, element: <BranchesPage /> },
      { path: ROUTES.FACILITY_CONTRACTS, element: <FacilityContractsPage /> },
      { path: ROUTES.USERS, element: <UsersPage /> },
    ],
  },
  {
    path: '*',
    element: (
      <Suspense fallback={<FullPageLoading />}>
        <NotFoundPage />
      </Suspense>
    ),
  },
]);
