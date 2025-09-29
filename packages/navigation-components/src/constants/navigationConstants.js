import {
  Home as HomeIcon,
  ImportExport as ApiIcon,
  Storage as DatasetIcon,
  Code as LowCodeIcon,
  Assignment as OrderIcon,
  Assessment as AnalyticsIcon,
  SupervisorAccount as AdminIcon
} from '@material-ui/icons';

// 抽屉宽度常量
export const DRAWER_WIDTH = 240;

// 语言常量
export const LOCALES = {
  CHINESE: 'zh',
  ENGLISH: 'en'
};

// 默认菜单项配置
export const DEFAULT_MENU_ITEMS = [
  { 
    text: '首页', 
    icon: HomeIcon, 
    path: '/' 
  },
  { 
    text: 'API管理', 
    icon: ApiIcon, 
    path: '/catalog',
    description: '浏览和管理所有API',
    module: 'API_MANAGEMENT'
  },
  { 
    text: '数据集', 
    icon: DatasetIcon, 
    path: '/datasets',
    description: '管理可用于创建API的数据集',
    module: 'DATASET_MANAGEMENT'
  },
  { 
    text: '低代码构建器', 
    icon: LowCodeIcon, 
    path: '/lowcode',
    description: '使用低代码方式创建API',
    module: 'LOWCODE_BUILDER'
  },
  { 
    text: '审核与订单', 
    icon: OrderIcon, 
    path: '/review-orders',
    description: '处理API审核请求和管理订阅订单',
    module: 'REVIEW_ORDERS'
  },
  { 
    text: '统计分析', 
    icon: AnalyticsIcon, 
    path: '/analytics',
    description: 'API使用统计和性能分析',
    module: 'ANALYTICS'
  },
];

// 管理员菜单项配置
export const ADMIN_MENU_ITEMS = [
  { 
    text: '管理控制台', 
    icon: AdminIcon, 
    path: '/admin',
    permission: 'admin_view',
    description: '统一管理平台：用户、权限、API、系统设置' 
  }
];

// 头部操作按钮配置
export const HEADER_ACTIONS = {
  NOTIFICATIONS: 'notifications',
  LANGUAGE: 'language',
  HELP: 'help',
  PROFILE: 'profile'
};

// 通知类型
export const NOTIFICATION_TYPES = {
  INFO: 'info',
  WARNING: 'warning',
  ERROR: 'error',
  SUCCESS: 'success'
};