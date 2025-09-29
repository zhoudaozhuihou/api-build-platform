import React, { useState, useEffect } from 'react';
import {
  Box,
  useTheme,
  useMediaQuery
} from '@material-ui/core';
import AppHeader from './AppHeader';
import SideNavigation from './SideNavigation';
import { DRAWER_WIDTH } from '../constants/navigationConstants';

/**
 * 导航布局组件
 * 整合头部导航栏和侧边导航栏
 */
const NavigationLayout = ({
  // 子组件
  children,
  
  // 基础配置
  title = 'API 平台',
  subtitle = '服务账号: api-service',
  
  // 样式类
  classes = {},
  
  // 导航数据
  menuItems = [],
  adminMenuItems = [],
  notifications = [],
  
  // 状态数据
  currentPath = '/',
  currentLanguage = 'zh',
  unseenCount = 0,
  permissions = {},
  enabledModules = {},
  isAdmin = false,
  
  // 功能开关
  showNotifications = true,
  showLanguageSwitch = true,
  showHelp = true,
  showProfile = true,
  
  // 事件处理
  onNavigate,
  onLanguageChange,
  onNotificationClick,
  onHelpClick,
  onProfileEdit,
  onSettingsClick,
  onLogout,
  
  // 翻译函数
  translate,
  
  // 初始抽屉状态
  initialDrawerOpen = false,
  
  // 收缩状态
  initialCollapsed = false,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  
  // 状态管理
  const [drawerOpen, setDrawerOpen] = useState(initialDrawerOpen);
  const [expandedItems, setExpandedItems] = useState({});
  const [collapsed, setCollapsed] = useState(initialCollapsed);
  
  // 移动端自动关闭抽屉
  useEffect(() => {
    if (isMobile) {
      setDrawerOpen(false);
    } else {
      setDrawerOpen(initialDrawerOpen);
    }
  }, [isMobile, initialDrawerOpen]);
  
  // 默认样式类
  const defaultClasses = {
    root: {
      display: 'flex',
    },
    content: {
      flexGrow: 1,
      padding: theme.spacing(3),
      transition: theme.transitions.create('margin', {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen,
      }),
      marginLeft: isMobile ? 0 : (drawerOpen ? (collapsed ? -DRAWER_WIDTH + 64 : 0) : -DRAWER_WIDTH),
      marginTop: 64, // AppBar height
      minHeight: 'calc(100vh - 64px)',
      backgroundColor: '#fafafa',
    },
    contentShift: {
      transition: theme.transitions.create('margin', {
        easing: theme.transitions.easing.easeOut,
        duration: theme.transitions.duration.enteringScreen,
      }),
      marginLeft: 0,
    },
  };
  
  // 合并样式类
  const mergedClasses = { ...defaultClasses, ...classes };
  
  // 事件处理函数
  const handleDrawerToggle = () => {
    setDrawerOpen(!drawerOpen);
  };
  
  const handleDrawerClose = () => {
    setDrawerOpen(false);
  };
  
  const handleToggleExpand = (itemId) => {
    setExpandedItems(prev => ({
      ...prev,
      [itemId]: !prev[itemId]
    }));
  };
  
  const handleToggleCollapse = () => {
    setCollapsed(!collapsed);
  };
  
  const handleNavigate = (path, item) => {
    if (onNavigate) {
      onNavigate(path, item);
    }
  };
  
  const handleLanguageChange = (langCode) => {
    if (onLanguageChange) {
      onLanguageChange(langCode);
    }
  };
  
  const handleNotificationClick = () => {
    if (onNotificationClick) {
      onNotificationClick();
    }
  };
  
  const handleHelpClick = () => {
    if (onHelpClick) {
      onHelpClick();
    }
  };
  
  const handleProfileEdit = () => {
    if (onProfileEdit) {
      onProfileEdit();
    }
  };
  
  const handleSettingsClick = () => {
    if (onSettingsClick) {
      onSettingsClick();
    }
  };
  
  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    }
  };
  
  return (
    <div style={mergedClasses.root}>
      {/* 头部导航栏 */}
      <AppHeader
        title={title}
        subtitle={subtitle}
        drawerOpen={drawerOpen}
        isMobile={isMobile}
        classes={classes.header || {}}
        onDrawerToggle={handleDrawerToggle}
        onLanguageChange={handleLanguageChange}
        onNotificationClick={handleNotificationClick}
        onHelpClick={handleHelpClick}
        onProfileEdit={handleProfileEdit}
        onSettingsClick={handleSettingsClick}
        onLogout={handleLogout}
        notifications={notifications}
        unseenCount={unseenCount}
        currentLanguage={currentLanguage}
        showNotifications={showNotifications}
        showLanguageSwitch={showLanguageSwitch}
        showHelp={showHelp}
        showProfile={showProfile}
        translate={translate}
      />
      
      {/* 侧边导航栏 */}
      <SideNavigation
        open={drawerOpen}
        variant={isMobile ? 'temporary' : 'persistent'}
        classes={classes.sidebar || {}}
        onClose={handleDrawerClose}
        onNavigate={handleNavigate}
        menuItems={menuItems}
        adminMenuItems={adminMenuItems}
        currentPath={currentPath}
        permissions={permissions}
        enabledModules={enabledModules}
        isAdmin={isAdmin}
        expandedItems={expandedItems}
        onToggleExpand={handleToggleExpand}
        collapsed={collapsed}
        onToggleCollapse={handleToggleCollapse}
        translate={translate}
      />
      
      {/* 主内容区域 */}
      <main
        style={{
          ...mergedClasses.content,
          ...(drawerOpen && !isMobile ? mergedClasses.contentShift : {})
        }}
      >
        {children}
      </main>
    </div>
  );
};

export default NavigationLayout;