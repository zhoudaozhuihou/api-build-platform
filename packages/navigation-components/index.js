// 导出所有导航组件
export { AppHeader, SideNavigation, NavigationLayout } from './src/components';

// 导出工具函数
export {
  isPathActive,
  filterMenuItems,
  generateBreadcrumbs,
  getMenuItemText,
  getMenuItemDescription,
  handleMobileNavigation,
  getNotificationBadgeText
} from './src/utils/navigationUtils';

// 导出常量
export {
  DRAWER_WIDTH,
  LANGUAGES,
  DEFAULT_MENU_ITEMS,
  ADMIN_MENU_ITEMS,
  HEADER_ACTIONS,
  NOTIFICATION_TYPES
} from './src/constants/navigationConstants';

// 导出类型定义
export {
  MenuItemType,
  NotificationItemType,
  HeaderConfigType,
  NavigationStateType,
  PermissionType,
  ModuleConfigType
} from './src/types';

// 默认导出NavigationLayout作为主要组件
export { default } from './src/components/NavigationLayout';