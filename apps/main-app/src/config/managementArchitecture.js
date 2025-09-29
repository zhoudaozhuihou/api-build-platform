/**
 * 统一管理模块信息架构配置
 * 重新设计的管理控制台架构，优化分类层级和导航结构
 */

// 管理模块主要分类
export const MANAGEMENT_CATEGORIES = {
  OVERVIEW: 'overview',
  RESOURCE_MANAGEMENT: 'resource_management', 
  USER_ACCESS: 'user_access',
  SYSTEM_CONFIG: 'system_config',
  MONITORING: 'monitoring'
};

// 重新设计的导航结构
export const MANAGEMENT_NAVIGATION = [
  {
    id: MANAGEMENT_CATEGORIES.OVERVIEW,
    label: '概览仪表板',
    icon: 'DashboardIcon',
    description: '系统整体状态和关键指标概览',
    path: '/admin/overview',
    priority: 1,
    permissions: ['admin_view']
  },
  {
    id: MANAGEMENT_CATEGORIES.RESOURCE_MANAGEMENT,
    label: '资源管理',
    icon: 'StorageIcon', 
    description: '管理API、数据集等核心资源',
    path: '/admin/resources',
    priority: 2,
    permissions: ['resource_manage'],
    children: [
      {
        id: 'api_management',
        label: 'API管理',
        icon: 'ApiIcon',
        description: '管理所有API资源、版本和配置',
        path: '/admin/resources/apis',
        permissions: ['api_manage', 'api_view']
      },
      {
        id: 'dataset_management', 
        label: '数据集管理',
        icon: 'StorageIcon',
        description: '管理数据集、数据源和连接',
        path: '/admin/resources/datasets',
        permissions: ['dataset_manage', 'dataset_view']
      },
      {
        id: 'connection_management',
        label: '连接管理',
        icon: 'LinkIcon',
        description: '管理数据库连接和外部服务',
        path: '/admin/resources/connections',
        permissions: ['connection_manage']
      }
    ]
  },
  {
    id: MANAGEMENT_CATEGORIES.USER_ACCESS,
    label: '用户与权限',
    icon: 'PeopleIcon',
    description: '管理用户、角色和访问权限',
    path: '/admin/users',
    priority: 3,
    permissions: ['user_manage'],
    children: [
      {
        id: 'user_management',
        label: '用户管理',
        icon: 'PersonIcon',
        description: '管理用户账户和基本信息',
        path: '/admin/users/accounts',
        permissions: ['user_manage', 'user_view']
      },
      {
        id: 'role_management',
        label: '角色管理', 
        icon: 'SecurityIcon',
        description: '管理用户角色和权限分配',
        path: '/admin/users/roles',
        permissions: ['role_manage']
      },
      {
        id: 'group_management',
        label: '用户组管理',
        icon: 'GroupIcon',
        description: '管理用户组和团队权限',
        path: '/admin/users/groups',
        permissions: ['group_manage']
      },
      {
        id: 'permission_management',
        label: '权限管理',
        icon: 'LockIcon',
        description: '管理系统权限和访问控制',
        path: '/admin/users/permissions',
        permissions: ['permission_manage']
      }
    ]
  },
  {
    id: MANAGEMENT_CATEGORIES.SYSTEM_CONFIG,
    label: '系统配置',
    icon: 'SettingsIcon',
    description: '系统参数和全局配置管理',
    path: '/admin/system',
    priority: 4,
    permissions: ['system_config'],
    children: [
      {
        id: 'general_settings',
        label: '基础设置',
        icon: 'SettingsIcon',
        description: '系统基础参数和全局配置',
        path: '/admin/system/general',
        permissions: ['system_config']
      },
      {
        id: 'security_settings',
        label: '安全设置',
        icon: 'SecurityIcon',
        description: '安全策略和访问控制配置',
        path: '/admin/system/security',
        permissions: ['security_config']
      },
      {
        id: 'notification_settings',
        label: '通知设置',
        icon: 'NotificationsIcon',
        description: '系统通知和消息配置',
        path: '/admin/system/notifications',
        permissions: ['notification_config']
      }
    ]
  },
  {
    id: MANAGEMENT_CATEGORIES.MONITORING,
    label: '监控分析',
    icon: 'TrendingUpIcon',
    description: '系统监控、日志和性能分析',
    path: '/admin/monitoring',
    priority: 5,
    permissions: ['monitoring_view'],
    children: [
      {
        id: 'system_monitoring',
        label: '系统监控',
        icon: 'MonitorIcon',
        description: '实时系统状态和性能监控',
        path: '/admin/monitoring/system',
        permissions: ['monitoring_view']
      },
      {
        id: 'audit_logs',
        label: '审计日志',
        icon: 'AssignmentIcon',
        description: '用户操作和系统事件日志',
        path: '/admin/monitoring/audit',
        permissions: ['audit_view']
      },
      {
        id: 'analytics_reports',
        label: '分析报告',
        icon: 'AnalyticsIcon',
        description: '使用统计和业务分析报告',
        path: '/admin/monitoring/analytics',
        permissions: ['analytics_view']
      }
    ]
  }
];

// 面包屑导航配置
export const BREADCRUMB_CONFIG = {
  separator: '/',
  showHome: true,
  homeLabel: '管理控制台',
  homePath: '/admin'
};

// 侧边栏配置
export const SIDEBAR_CONFIG = {
  width: 280,
  collapsedWidth: 64,
  showLabels: true,
  showTooltips: true,
  groupSeparator: true,
  expandable: true
};

// 页面布局配置
export const LAYOUT_CONFIG = {
  header: {
    height: 64,
    showBreadcrumb: true,
    showUserMenu: true,
    showNotifications: true
  },
  content: {
    padding: 24,
    maxWidth: '100%',
    responsive: true
  },
  footer: {
    show: false,
    height: 48
  }
};

// 权限映射
export const PERMISSION_MAPPING = {
  // 资源管理权限
  'api_manage': ['api_create', 'api_edit', 'api_delete', 'api_view'],
  'dataset_manage': ['dataset_create', 'dataset_edit', 'dataset_delete', 'dataset_view'],
  'connection_manage': ['connection_create', 'connection_edit', 'connection_delete', 'connection_view'],
  
  // 用户管理权限
  'user_manage': ['user_create', 'user_edit', 'user_delete', 'user_view'],
  'role_manage': ['role_create', 'role_edit', 'role_delete', 'role_view'],
  'group_manage': ['group_create', 'group_edit', 'group_delete', 'group_view'],
  'permission_manage': ['permission_assign', 'permission_revoke', 'permission_view'],
  
  // 系统配置权限
  'system_config': ['config_edit', 'config_view'],
  'security_config': ['security_edit', 'security_view'],
  'notification_config': ['notification_edit', 'notification_view'],
  
  // 监控权限
  'monitoring_view': ['system_monitor', 'performance_view'],
  'audit_view': ['audit_read', 'log_view'],
  'analytics_view': ['report_view', 'stats_view']
};

// 快捷操作配置
export const QUICK_ACTIONS = [
  {
    id: 'create_api',
    label: '创建API',
    icon: 'AddIcon',
    path: '/admin/resources/apis/create',
    permissions: ['api_create'],
    category: MANAGEMENT_CATEGORIES.RESOURCE_MANAGEMENT
  },
  {
    id: 'add_user',
    label: '添加用户',
    icon: 'PersonAddIcon',
    path: '/admin/users/accounts/create',
    permissions: ['user_create'],
    category: MANAGEMENT_CATEGORIES.USER_ACCESS
  },
  {
    id: 'upload_dataset',
    label: '上传数据集',
    icon: 'CloudUploadIcon',
    path: '/admin/resources/datasets/upload',
    permissions: ['dataset_create'],
    category: MANAGEMENT_CATEGORIES.RESOURCE_MANAGEMENT
  },
  {
    id: 'system_backup',
    label: '系统备份',
    icon: 'BackupIcon',
    path: '/admin/system/backup',
    permissions: ['system_config'],
    category: MANAGEMENT_CATEGORIES.SYSTEM_CONFIG
  }
];

// 搜索配置
export const SEARCH_CONFIG = {
  placeholder: '搜索管理功能、用户、API...',
  categories: [
    { id: 'all', label: '全部' },
    { id: 'users', label: '用户' },
    { id: 'apis', label: 'API' },
    { id: 'datasets', label: '数据集' },
    { id: 'settings', label: '设置' }
  ],
  recentSearches: true,
  suggestions: true
};

// 导出默认配置
export default {
  MANAGEMENT_CATEGORIES,
  MANAGEMENT_NAVIGATION,
  BREADCRUMB_CONFIG,
  SIDEBAR_CONFIG,
  LAYOUT_CONFIG,
  PERMISSION_MAPPING,
  QUICK_ACTIONS,
  SEARCH_CONFIG
};