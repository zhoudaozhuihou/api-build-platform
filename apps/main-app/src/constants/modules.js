// 模块常量定义
export const MODULES = {
  API_MANAGEMENT: 'api_management',
  DATASET_MANAGEMENT: 'dataset_management', 
  LOWCODE_BUILDER: 'lowcode_builder',
  REVIEW_ORDERS: 'review_orders',
  ANALYTICS: 'analytics',
  USER_MANAGEMENT: 'user_management',
  SYSTEM_SETTINGS: 'system_settings',
  LOG_MANAGEMENT: 'log_management'
};

// 模块显示名称映射
export const MODULE_NAMES = {
  [MODULES.API_MANAGEMENT]: 'API 管理',
  [MODULES.DATASET_MANAGEMENT]: '数据集管理',
  [MODULES.LOWCODE_BUILDER]: '低代码构建器',
  [MODULES.REVIEW_ORDERS]: '订单审核',
  [MODULES.ANALYTICS]: '数据分析',
  [MODULES.USER_MANAGEMENT]: '用户管理',
  [MODULES.SYSTEM_SETTINGS]: '系统设置',
  [MODULES.LOG_MANAGEMENT]: '日志管理'
};

// 默认启用的模块
export const DEFAULT_ENABLED_MODULES = [
  MODULES.API_MANAGEMENT,
  MODULES.DATASET_MANAGEMENT,
  MODULES.LOWCODE_BUILDER,
  MODULES.REVIEW_ORDERS,
  MODULES.ANALYTICS
];