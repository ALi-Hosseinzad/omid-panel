import { type MenuItemDto } from '@/services/menu/types';

import { MOCK_MAIN_MENU } from './mock/menu';
import { buildMenu, findMenuItemByPath } from './menu';
import { ROUTES } from './routes';

const groups = buildMenu(MOCK_MAIN_MENU);
const paths = (menu: typeof groups) =>
  menu.flatMap((group) => group.items.map((item) => item.path));

describe('buildMenu', () => {
  it('maps backend urls to our routes and groups roots that have children', () => {
    expect(groups.map((group) => group.title)).toEqual([
      '',
      'اطلاعات پایه',
      'تسهیلات',
      'گزارش و کنترل',
    ]);
    expect(groups.map((group) => group.items.map((item) => item.path))).toEqual([
      [ROUTES.HOME],
      [ROUTES.BRANCHES],
      [ROUTES.FACILITY_CONTRACTS],
      [ROUTES.USERS],
    ]);
  });

  it('shows items whose parent is missing without a group', () => {
    const menu = buildMenu(MOCK_MAIN_MENU.filter((item) => item.title !== 'گزارش و کنترل'));
    expect(menu.map((group) => group.title)).toEqual(['', 'اطلاعات پایه', 'تسهیلات', '']);
    expect(menu[3]?.items.map((item) => item.path)).toEqual([ROUTES.USERS]);
  });

  it('hides inactive items, unknown urls and empty groups', () => {
    const changed: Record<string, Partial<MenuItemDto>> = {
      '/facility/user-management': { isActive: false },
      '/facility/contracts': { isActive: false },
      '/base-info/branches': { isActive: false },
    };
    const menu = buildMenu(
      MOCK_MAIN_MENU.map((item) => ({ ...item, ...(item.url ? changed[item.url] : undefined) })),
    );
    expect(menu.some((group) => group.title === 'گزارش و کنترل')).toBe(false);
    expect(menu.some((group) => group.title === 'تسهیلات')).toBe(false);
    expect(menu.some((group) => group.title === 'اطلاعات پایه')).toBe(false);
    expect(paths(menu)).not.toContain(ROUTES.USERS);
    expect(paths(menu)).not.toContain(ROUTES.FACILITY_CONTRACTS);
    expect(paths(menu)).not.toContain(ROUTES.BRANCHES);
    expect(paths(menu)).toContain(ROUTES.HOME);
  });
});

describe('findMenuItemByPath', () => {
  it('matches home only on the root path', () => {
    expect(findMenuItemByPath(groups, ROUTES.HOME)?.label).toBe('خانه');
    expect(findMenuItemByPath(groups, ROUTES.USERS)?.label).toBe('مدیریت کاربران');
    expect(findMenuItemByPath(groups, ROUTES.FACILITY_CONTRACTS)?.label).toBe('قراردادهای تسهیلات');
    expect(findMenuItemByPath(groups, ROUTES.BRANCHES)?.label).toBe('شعب');
  });

  it('ignores unknown paths', () => {
    expect(findMenuItemByPath(groups, '/unknown')).toBeUndefined();
  });
});
