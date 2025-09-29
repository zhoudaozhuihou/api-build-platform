// User Management Module Entry Point

// 导出组件
export { default as UserDashboard } from './components/UserDashboard';
export { default as EnhancedUserDashboard } from './components/EnhancedUserDashboard';
export { default as ModernUserDashboard } from './components/ModernUserDashboard';

// 导出Redux相关
export { default as userBackendSlice } from './slices/userBackendSlice';
export * from './slices/userBackendSlice';

// 导出服务
export * from './services/userService';

// 导出工具函数
export * from './utils/userUtils';