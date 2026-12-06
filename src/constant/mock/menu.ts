import { type MenuItemDto } from '@/services/menu/types';

/** منوی سایدبار (Authentication/MainMenu) — خانه و مدیریت کاربران */
export const MOCK_MAIN_MENU: MenuItemDto[] = [
  {
    id: 3,
    parentId: 3,
    title: 'خانه',
    enTitle: 'Home',
    url: '/home',
    iconName: 'home',
    actionName: null,
    controllerName: null,
    isRootMenu: true,
    isInternalMenu: false,
    creationTime: '2021-03-23T00:00:00',
    isActive: true,
  },
  {
    id: 40,
    parentId: null,
    title: 'گزارش و کنترل',
    enTitle: 'Control',
    url: '/control',
    iconName: 'mdi-shield',
    actionName: null,
    controllerName: null,
    isRootMenu: true,
    isInternalMenu: false,
    creationTime: '2026-10-22T12:24:51.883',
    isActive: true,
  },
  {
    id: 48,
    parentId: 40,
    title: 'مدیریت کاربران',
    enTitle: 'UserManagement',
    url: '/facility/user-management',
    iconName: 'mdi-account-cog',
    actionName: 'admin.users.read',
    controllerName: 'Facility',
    isRootMenu: false,
    isInternalMenu: true,
    creationTime: '2026-10-22T12:24:51.883',
    isActive: true,
  },
];

/** url آیتم‌هایی که کاربر شعبه در منو دارد */
export const BRANCH_MENU_URLS = ['/home', '/facility/user-management'];
