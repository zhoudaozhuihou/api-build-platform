import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  Home as HomeIcon,
  ImportExport as ApiIcon,
  Storage as DatasetIcon,
  Assessment as AnalyticsIcon,
  Assignment as OrderIcon,
  SupervisorAccount as AdminIcon,
  Code as LowCodeIcon
} from '@material-ui/icons';
import { useLocation, useHistory } from 'react-router-dom';
import { useFeatureFlags } from '../../contexts/FeatureFlagContext';

import { NavigationLayout } from '@api-platform/navigation-components';
// import MarketSwitcher from '../MarketSwitcher';

// 引入自定义hook
import useI18n from '../../hooks/useI18n';
import usePermission from '../../hooks/usePermission';

// Redux 
import { setLanguage } from '../../redux/slices/uiSlice';
import { logout } from '../../redux/slices/authSlice';
import { 
  fetchNotifications, 
  markAsSeen, 
  markAllAsSeen, 
  selectNotifications, 
  selectUnseenCount 
} from '../../redux/slices/notificationSlice';

// 导入模块常量
import { MODULES } from '../../constants/modules';

const DRAWER_WIDTH = 240;

function Layout({ children }) {
  const location = useLocation();
  const history = useHistory();
  const dispatch = useDispatch();
  const { translate, changeLanguage, currentLanguage, LOCALES } = useI18n();
  const { checkPermission, isAdmin } = usePermission();
  const { isModuleEnabled, MODULES } = useFeatureFlags();
  
  // Redux状态
  const notifications = useSelector(selectNotifications);
  const unseenCount = useSelector(selectUnseenCount);
  const drawerOpen = useSelector(state => state.ui.drawerOpen);
  
  // 菜单配置
  const menuItems = [
    { text: 'menu.home', icon: <HomeIcon />, path: '/' },
    {
      text: 'menu.apiCatalog',
      icon: <ApiIcon />,
      path: '/catalog',
      description: 'menu.apiCatalog.description',
      module: MODULES.API_MANAGEMENT
    },
    {
      text: 'menu.createApi',
      icon: <LowCodeIcon />,
      path: '/lowcode',
      description: 'menu.createApi.description',
      module: MODULES.LOWCODE_BUILDER
    },
    {
      text: 'menu.datasets',
      icon: <DatasetIcon />,
      path: '/datasets',
      description: 'menu.datasets.description',
      module: MODULES.DATASET_MANAGEMENT
    },
    {
      text: 'menu.review',
      icon: <OrderIcon />,
      path: '/review',
      description: 'menu.review.description',
      module: MODULES.REVIEW_ORDERS
    },
    {
      text: 'menu.orders',
      icon: <OrderIcon />,
      path: '/orders',
      description: 'menu.orders.description',
      module: MODULES.REVIEW_ORDERS
    },
    {
      text: 'menu.analytics',
      icon: <AnalyticsIcon />,
      path: '/analytics',
      description: 'menu.analytics.description',
      module: MODULES.ANALYTICS
    },
  ];

  // 过滤掉当前市场不支持的模块
  const filteredMenuItems = menuItems.filter(item =>
    !item.module || isModuleEnabled(item.module)
  );

  // 权限管理菜单
  const adminMenuItems = [
    {
      text: 'menu.adminConsole',
      icon: <AdminIcon />,
      path: '/admin',
      permission: 'admin_view',
      description: 'menu.adminConsole.description'
    }
  ];

  // 初始化加载通知
  useEffect(() => {
    dispatch(fetchNotifications());
  }, [dispatch]);

  // 事件处理函数
  const handleLanguageChange = (lang) => {
    dispatch(setLanguage(lang));
    changeLanguage(lang);
  };

  const handleLogout = () => {
    dispatch(logout());
    history.push('/');
  };

  const handleNavigate = (path) => {
    history.push(path);
  };

  const handleNotificationAction = (action, notificationId) => {
    if (action === 'markAllSeen') {
      dispatch(markAllAsSeen());
    } else if (action === 'markSeen' && notificationId) {
      dispatch(markAsSeen(notificationId));
    }
  };

  const [localDrawerOpen, setLocalDrawerOpen] = useState(false);

  const handleDrawerToggle = () => {
    // 这里可以dispatch一个action来切换drawer状态
    // 暂时使用本地状态管理
    setLocalDrawerOpen(!localDrawerOpen);
  };

  return (
    <NavigationLayout
      title="API 平台"
      subtitle={`服务账号: api-service`}
      menuItems={filteredMenuItems}
      adminMenuItems={adminMenuItems}
      notifications={notifications}
      unseenCount={unseenCount}
      currentPath={location.pathname}
      currentLanguage={currentLanguage}
      permissions={{
        check: checkPermission
      }}
      enabledModules={(moduleKey) => isModuleEnabled(moduleKey)}
      isAdmin={isAdmin()}
      onNavigate={handleNavigate}
      onLanguageChange={handleLanguageChange}
      onNotificationClick={handleNotificationAction}
      onHelpClick={() => {
        // 打开帮助中心
        history.push('/help');
      }}
      onProfileEdit={() => {
        // 打开个人信息页面
        console.log('打开个人信息页面');
      }}
      onSettingsClick={() => {
        // 打开设置页面
        console.log('打开设置页面');
      }}
      onLogout={handleLogout}
      translate={translate}
      initialDrawerOpen={false}
      showProfile={true}
      showNotifications={true}
      showLanguageSwitch={true}
      showHelp={true}
    >
      {children}
    </NavigationLayout>
  );
}

export default Layout;