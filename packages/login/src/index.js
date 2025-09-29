// 导出登录页面组件
import LoginPage from './components/LoginPage.jsx';
import useI18n from './hooks/useI18n.js';
import I18nProvider, { useI18nContext } from './I18nProvider.jsx';
import PrivateRoute from './PrivateRoute.jsx';

// 命名导出所有组件和功能
export { LoginPage, useI18n, I18nProvider, useI18nContext, PrivateRoute };

// 默认导出对象形式
export default {
  LoginPage,
  useI18n,
  I18nProvider,
  useI18nContext,
  PrivateRoute
};