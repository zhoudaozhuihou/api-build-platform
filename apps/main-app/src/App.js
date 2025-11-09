import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ThemeProvider } from '@material-ui/core/styles';
import CssBaseline from '@material-ui/core/CssBaseline';
import Container from '@material-ui/core/Container';
import { Route, Switch, Redirect } from 'react-router-dom';
import Typography from '@material-ui/core/Typography';
import Chip from '@material-ui/core/Chip';
import Layout from './components/Layout';
import Toast from './components/Toast';
import ApiCatalog from './pages/ApiCatalog';
import LowCode from './pages/LowCode';
import HomePage from './pages/HomePage';

import JsonTableDemo from './pages/JsonTableDemo';
import JsonComponentDemo from './pages/JsonComponentDemo';
import DatasetSearchDemo from './pages/DatasetSearchDemo';
import VisualJoinBuilderDemo from './pages/VisualJoinBuilderDemo';

// 新增页面组件
import DatasetsPage from './pages/DatasetsPage';
import ReviewCenterPage from './pages/ReviewCenterPage';
import OrderCenterPage from './pages/OrderCenterPage';
import ReviewOrdersPage from './pages/ReviewOrdersPage';
import AnalyticsPage from './pages/AnalyticsPage';

// 导入新的仪表板组件
import ApiDashboard from '@api-build-example/api-management/components/ApiDashboard';
import DatasetDashboard from '@api-build-example/dataset-management/components/DatasetDashboard';
import { UserDashboard } from '@api-build-example/user-management';

// 导入美化的仪表板组件
import { EnhancedApiDashboard } from '@api-build-example/api-management';
import { EnhancedDatasetDashboard } from '@api-build-example/dataset-management';
import { EnhancedUserDashboard } from '@api-build-example/user-management';

// 导入现代化仪表板组件
import { ModernApiDashboard } from '@api-build-example/api-management';
import { ModernDatasetDashboard } from '@api-build-example/dataset-management';
import { ModernUserDashboard } from '@api-build-example/user-management';

// 统一管理页面组件
import UnifiedManagementPage from './pages/admin/UnifiedManagementPage';
import ManagementCenter from './pages/ManagementCenter';
import UnauthorizedPage from './pages/admin/UnauthorizedPage';
import ProtectedRoute from './components/ProtectedRoute';

// 新增页面
import LoginPage from './pages/auth/LoginPage';
import NotFoundPage from './pages/NotFoundPage';
import HelpCenter from './pages/HelpCenter';
import ErrorBoundary from './components/ErrorBoundary';

// 添加国际化提供
import I18nProvider from './i18n/I18nProvider';

// Redux状态和操作
import { selectDarkMode } from './redux/slices/uiSlice';
import { fetchApis, fetchCategories } from './redux/slices/apiSlice';
import { fetchUsers } from './redux/slices/auth/userSlice';
import { selectIsAuthenticated } from './redux/slices/authSlice';
import { loginSuccess } from './redux/slices/authSlice';

// 导入新主
import { lightTheme, darkTheme } from './theme';



import { FeatureFlagProvider, useFeatureFlags } from './contexts/FeatureFlagContext';
import withFeatureAccess from './hoc/withFeatureAccess';

import TableJoinerFlow from './pages/TableJoinerFlow';
import InteractiveTableDemo from './pages/InteractiveTableDemo';
import SearchDropdownDemo from './pages/SearchDropdownDemo';
import DataVisualizationDemo from './pages/DataVisualizationDemo';

function AppContent() {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const { MODULES } = useFeatureFlags();
  
  // 如果未登录且不在登录页，重定向到登录
  const PrivateRoute = ({ children, ...rest }) => {
    return (
      <Route
        {...rest}
        render={({ location }) =>
          isAuthenticated ? (
            children
          ) : (
            <Redirect
              to={{
                pathname: "/login",
                state: { from: location }
              }}
            />
          )
        }
      />
    );
  };

  // 使用高阶组件保护路由
  const ProtectedDatasetsPage = withFeatureAccess(DatasetsPage, MODULES.DATASET_MANAGEMENT);
  const ProtectedReviewOrdersPage = withFeatureAccess(ReviewOrdersPage, MODULES.REVIEW_ORDERS);
  const ProtectedLowCode = withFeatureAccess(LowCode, MODULES.LOWCODE_BUILDER);
  const ProtectedAnalyticsPage = withFeatureAccess(AnalyticsPage, MODULES.ANALYTICS);

  return (
    <ErrorBoundary>
      <Switch>
        <Route exact path="/login" component={LoginPage} />
        
        <PrivateRoute path="/">
          <Layout>
            <Switch>
              <Route exact path="/" component={HomePage} />
              <Route path="/catalog">
                <Container maxWidth="lg" style={{ marginTop: '2rem', marginBottom: '2rem' }}>
                  <ApiCatalog />
                </Container>
              </Route>
              <Route path="/datasets">
                <Container maxWidth="lg" style={{ marginTop: '2rem', marginBottom: '2rem' }}>
                  <ProtectedDatasetsPage />
                </Container>
              </Route>
              <Route path="/api-dashboard">
                <div style={{ padding: 0, margin: 0 }}>
                  <EnhancedApiDashboard />
                </div>
              </Route>
              <Route path="/dataset-dashboard">
                <div style={{ padding: 0, margin: 0 }}>
                  <EnhancedDatasetDashboard />
                </div>
              </Route>
              <Route path="/user-dashboard">
                <div style={{ padding: 0, margin: 0 }}>
                  <EnhancedUserDashboard />
                </div>
              </Route>
              <Route path="/modern/api-dashboard">
                <div style={{ padding: 0, margin: 0 }}>
                  <ModernApiDashboard />
                </div>
              </Route>
              <Route path="/modern/dataset-dashboard">
                <div style={{ padding: 0, margin: 0 }}>
                  <ModernDatasetDashboard />
                </div>
              </Route>
              <Route path="/modern/user-dashboard">
                <div style={{ padding: 0, margin: 0 }}>
                  <ModernUserDashboard />
                </div>
              </Route>
              <Route path="/review-center">
                <Container maxWidth="lg" style={{ marginTop: '2rem', marginBottom: '2rem' }}>
                  <ReviewCenterPage />
                </Container>
              </Route>
              <Route path="/order-center">
                <Container maxWidth="lg" style={{ marginTop: '2rem', marginBottom: '2rem' }}>
                  <OrderCenterPage />
                </Container>
              </Route>
              <Route path="/create-api">
                <Container maxWidth="lg" style={{ marginTop: '2rem', marginBottom: '2rem' }}>
                  <ProtectedLowCode />
                </Container>
              </Route>
              <Route path="/review">
                <Container maxWidth="lg" style={{ marginTop: '2rem', marginBottom: '2rem' }}>
                  <ProtectedReviewOrdersPage />
                </Container>
              </Route>
              <Route path="/analytics">
                <Container maxWidth="lg" style={{ marginTop: '2rem', marginBottom: '2rem' }}>
                  <ProtectedAnalyticsPage />
                </Container>
              </Route>
              <Route path="/lowcode">
                <Container maxWidth="lg" style={{ marginTop: '2rem', marginBottom: '2rem' }}>
                  <ProtectedLowCode />
                </Container>
              </Route>

              <Route path="/json-table-demo">
                <JsonTableDemo />
              </Route>
              <Route path="/json-component-demo">
                <JsonComponentDemo />
              </Route>
              <Route path="/dataset-search-demo">
                <DatasetSearchDemo />
              </Route>
              <Route path="/visual-join-builder">
                <VisualJoinBuilderDemo />
              </Route>
              <Route path="/table-joiner-flow">
                <TableJoinerFlow />
              </Route>
              <Route path="/interactive-table-demo">
                <InteractiveTableDemo />
              </Route>
              <Route path="/search-dropdown-demo">
                <SearchDropdownDemo />
              </Route>
              <Route path="/data-visualization-demo">
                <DataVisualizationDemo />
              </Route>
              <Route path="/help">
                <Container maxWidth="lg" style={{ marginTop: '1rem', marginBottom: '2rem' }}>
                  <HelpCenter />
                </Container>
              </Route>
              
              {/* 统一管理控制台路由 - 替换所有原有分散的管理页面 */}
              <ProtectedRoute 
                path="/admin"
                permissions="admin_view"
                component={UnifiedManagementPage}
              />
              
              {/* 新的管理中心路由 - 整合API、数据集、用户管理 */}
              <Route path="/management">
                <div style={{ padding: 0, margin: 0 }}>
                  <ManagementCenter />
                </div>
              </Route>
              
              <Route path="/unauthorized" component={UnauthorizedPage} />
              <Route path="*" component={NotFoundPage} />
            </Switch>
            <Toast />
          </Layout>
        </PrivateRoute>
      </Switch>
    </ErrorBoundary>
  );
}

function App() {
  const dispatch = useDispatch();
  const isDarkMode = useSelector(selectDarkMode);

  // 根据暗色模式选择主题
  const theme = isDarkMode ? darkTheme : lightTheme;

  // 加载初始数据
  useEffect(() => {
    dispatch(fetchApis());
    dispatch(fetchCategories());
    // 保留用户列表加载，但移除自动设置当前用户与登录成功，以便使用真实登录流程
    dispatch(fetchUsers());
  }, [dispatch]);

  return (
    <FeatureFlagProvider initialMarket={process.env.REACT_APP_MARKET || 'china'}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <I18nProvider>
          <AppContent />
        </I18nProvider>
      </ThemeProvider>
    </FeatureFlagProvider>
  );
}

export default App;
