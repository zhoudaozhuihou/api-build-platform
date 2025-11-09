import {
  Home as HomeIcon,
  MenuBook as MenuBookIcon,
  Code as CodeIcon,
  Storage as StorageIcon,
  Dashboard as DashboardIcon,
  People as PeopleIcon,
  Settings as SettingsIcon,
  Assessment as AnalyticsIcon,
} from '@material-ui/icons';

/**
 * 导航菜单配置
 * 在这里可以方便地添加、修改、删除导航项
 */
export const NAVIGATION_CONFIG = [
  {
    text: 'API 目录',
    icon: MenuBookIcon,
    path: '/catalog',
    description: '浏览和管理所有API'
  },
  {
    text: '创建 API',
    icon: CodeIcon,
    path: '/lowcode',
    description: '使用低代码方式创建API'
  },
  {
    text: '数据集',
    icon: StorageIcon,
    path: '/datasets',
    description: '管理可用于创建API的数据集'
  },
  {
    text: '审核',
    icon: DashboardIcon,
    path: '/review',
    description: '处理API审核请求'
  },
  {
    text: '订单',
    icon: PeopleIcon,
    path: '/orders',
    description: '管理订阅订单'
  },
  {
    text: '分析',
    icon: AnalyticsIcon,
    path: '/analytics',
    description: 'API使用统计和性能分析'
  },
  {
    text: '管理中心',
    icon: SettingsIcon,
    path: '/management',
    description: '统一管理平台：用户、权限、API、系统设置'
  }
];

/**
 * 首页菜单配置
 */
export const HOME_MENU_CONFIG = [
  {
    text: '标准首页',
    path: '/',
    description: '标准的首页界面'
  },
  {
    text: '营销首页',
    path: '/marketing',
    description: '面向营销的首页界面'
  },
  {
    text: '开发者首页',
    path: '/developer',
    description: '面向开发者的首页界面'
  }
];