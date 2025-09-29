import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Avatar,
  Menu,
  MenuItem,
  Tooltip,
  Box,
  Button,
  Badge,
  Popover,
  Card,
  CardContent,
  CardHeader,
  Divider,
  ListItemIcon,
  useMediaQuery,
  useTheme
} from '@material-ui/core';
import {
  Menu as MenuIcon,
  ImportExport as ApiIcon,
  Notifications as NotificationsIcon,
  Help as HelpIcon,
  AccountCircle as AccountIcon,
  Person as PersonIcon,
  Settings as SettingsIcon,
  ExitToApp as LogoutIcon,
  Check as CheckIcon
} from '@material-ui/icons';
import clsx from 'clsx';
import { DRAWER_WIDTH } from '../constants/navigationConstants';
import { getNotificationBadgeText } from '../utils/navigationUtils';

/**
 * 语言切换图标组件
 */
const LanguageToggleIcon = ({ currentLanguage }) => {
  const iconStyle = {
    position: 'relative',
    transition: 'transform 0.3s ease',
    transform: currentLanguage === 'zh' ? 'rotateY(0deg)' : 'rotateY(180deg)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  };
  
  const circleStyle = {
    width: 24,
    height: 24,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    padding: 2,
  };
  
  return (
    <div style={iconStyle}>
      <div style={circleStyle}>
        <Typography 
          variant="caption" 
          style={{ 
            fontWeight: 'bold', 
            fontSize: '0.7rem',
            color: 'white'
          }}
        >
          {currentLanguage === 'zh' ? 'ZH' : 'EN'}
        </Typography>
      </div>
    </div>
  );
};

/**
 * 应用头部导航栏组件
 */
const AppHeader = ({
  // 基础配置
  title = 'API 平台',
  subtitle = '服务账号: api-service',
  drawerOpen = false,
  isMobile = false,
  
  // 样式类
  classes = {},
  
  // 事件处理
  onDrawerToggle,
  onLanguageChange,
  onNotificationClick,
  onHelpClick,
  onProfileEdit,
  onSettingsClick,
  onLogout,
  
  // 数据
  notifications = [],
  unseenCount = 0,
  currentLanguage = 'zh',
  languages = [
    { code: 'zh', name: '中文', nativeName: '中文' },
    { code: 'en', name: 'English', nativeName: 'English' }
  ],
  
  // 功能开关
  showNotifications = true,
  showLanguageSwitch = true,
  showHelp = true,
  showProfile = true,
  
  // 翻译函数
  translate = (key, params) => {
    // 默认翻译映射
    const defaultTranslations = {
      'app.title': 'API 平台',
      'app.serviceAccount': '服务账号: {{account}}',
      'header.notifications': '消息提醒',
      'header.language': '语言切换',
      'header.help': '帮助中心',
      'notifications.title': '通知消息',
      'notifications.empty': '暂无通知消息',
      'notifications.viewAll': '查看全部',
      'language.chinese': '中文',
      'language.english': 'English',
      'profile.info': '个人信息',
      'profile.settings': '设置',
      'profile.logout': '退出登录'
    };
    
    let text = defaultTranslations[key] || key;
    if (params) {
      Object.keys(params).forEach(param => {
        text = text.replace(`{{${param}}}`, params[param]);
      });
    }
    return text;
  }
}) => {
  const theme = useTheme();
  const [anchorEl, setAnchorEl] = useState(null);
  const [languageAnchorEl, setLanguageAnchorEl] = useState(null);
  const [notificationAnchorEl, setNotificationAnchorEl] = useState(null);
  
  // 默认样式类
  const defaultClasses = {
    appBar: {
      zIndex: theme.zIndex.drawer + 1,
      transition: theme.transitions.create(['width', 'margin'], {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen,
      }),
      backgroundColor: '#ffffff',
      color: '#202124',
      boxShadow: '0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24)',
      borderBottom: '1px solid #e8eaed',
    },
    appBarShift: {
      marginLeft: DRAWER_WIDTH,
      width: `calc(100% - ${DRAWER_WIDTH}px)`,
      transition: theme.transitions.create(['width', 'margin'], {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.enteringScreen,
      }),
    },
    menuButton: {
      marginRight: 36,
      color: '#5f6368',
      '&:hover': {
        backgroundColor: '#f1f3f4',
        color: '#202124',
      },
    },
    hide: {
      display: 'none',
    },
    title: {
      flexGrow: 1,
      display: 'flex',
      alignItems: 'center',
    },
    logo: {
      marginRight: theme.spacing(1),
      fontSize: '1.8rem',
      color: '#1a73e8',
      fontWeight: 600,
    },
    teamName: {
      fontWeight: 600,
      marginRight: theme.spacing(1),
      color: '#202124',
    },
    serviceAccount: {
      fontSize: '0.75rem',
      opacity: 0.7,
      marginLeft: theme.spacing(1),
      color: '#5f6368',
    },
    headerActions: {
      display: 'flex',
      alignItems: 'center',
    },
    headerIcon: {
      marginLeft: theme.spacing(2),
      color: '#5f6368',
      transition: 'all 0.2s ease-in-out',
      '&:hover': {
        color: '#1a73e8',
        backgroundColor: '#f1f3f4',
      },
    },
    avatarButton: {
      padding: 0,
      marginLeft: theme.spacing(2),
    },
    avatar: {
      backgroundColor: '#1a73e8',
      color: '#ffffff',
      fontWeight: 600,
    },
    notificationPopover: {
      width: 360,
      maxHeight: 450,
    },
    notificationCard: {
      margin: theme.spacing(1),
      '&:last-child': {
        marginBottom: theme.spacing(1),
      },
    },
    notificationItem: {
      borderBottom: `1px solid ${theme.palette.divider}`,
      '&:last-child': {
        borderBottom: 'none',
      },
    },
    noNotifications: {
      textAlign: 'center',
      padding: theme.spacing(3),
      color: theme.palette.text.secondary,
    },
    unseenBadge: {
      backgroundColor: '#ff4444',
    },
  };
  
  // 合并样式类
  const mergedClasses = { ...defaultClasses, ...classes };
  
  // 事件处理函数
  const handleProfileMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };
  
  const handleMenuClose = () => {
    setAnchorEl(null);
  };
  
  const handleLanguageMenuOpen = (event) => {
    setLanguageAnchorEl(event.currentTarget);
  };
  
  const handleLanguageMenuClose = () => {
    setLanguageAnchorEl(null);
  };
  
  const handleLanguageSelect = (langCode) => {
    if (onLanguageChange) {
      onLanguageChange(langCode);
    }
    handleLanguageMenuClose();
  };
  
  const handleNotificationMenuOpen = (event) => {
    setNotificationAnchorEl(event.currentTarget);
    if (onNotificationClick && unseenCount > 0) {
      onNotificationClick();
    }
  };
  
  const handleNotificationMenuClose = () => {
    setNotificationAnchorEl(null);
  };
  
  const handleProfileEdit = () => {
    handleMenuClose();
    if (onProfileEdit) {
      onProfileEdit();
    }
  };
  
  const handleSettings = () => {
    handleMenuClose();
    if (onSettingsClick) {
      onSettingsClick();
    }
  };
  
  const handleLogout = () => {
    handleMenuClose();
    if (onLogout) {
      onLogout();
    }
  };
  
  return (
    <AppBar
      position="fixed"
      style={{
        ...mergedClasses.appBar,
        ...(drawerOpen && !isMobile ? mergedClasses.appBarShift : {})
      }}
    >
      <Toolbar>
        <IconButton
          color="inherit"
          aria-label="open drawer"
          onClick={onDrawerToggle}
          edge="start"
          style={{
            ...mergedClasses.menuButton,
            ...(drawerOpen && !isMobile ? mergedClasses.hide : {})
          }}
        >
          <MenuIcon />
        </IconButton>
        
        <div style={mergedClasses.title}>
          <ApiIcon style={mergedClasses.logo} />
          <Typography variant="h6" style={mergedClasses.teamName} noWrap>
            {translate('app.title')}
          </Typography>
          <Typography variant="caption" style={mergedClasses.serviceAccount} noWrap>
            {translate('app.serviceAccount', { account: 'api-service' })}
          </Typography>
        </div>
        
        <div style={mergedClasses.headerActions}>
          {/* 消息提醒中心 */}
          {showNotifications && (
            <>
              <Tooltip title={translate('header.notifications')}>
                <IconButton 
                  color="inherit" 
                  style={mergedClasses.headerIcon}
                  onClick={handleNotificationMenuOpen}
                >
                  <Badge 
                    color="secondary" 
                    badgeContent={getNotificationBadgeText(unseenCount)} 
                    invisible={unseenCount === 0} 
                    overlap="rectangular"
                  >
                    <NotificationsIcon />
                  </Badge>
                </IconButton>
              </Tooltip>
              
              <Popover
                id="notification-popover"
                anchorEl={notificationAnchorEl}
                keepMounted
                open={Boolean(notificationAnchorEl)}
                onClose={handleNotificationMenuClose}
                anchorOrigin={{
                  vertical: 'bottom',
                  horizontal: 'center',
                }}
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
                }}
                PaperProps={{
                  style: mergedClasses.notificationPopover
                }}
              >
                <div>
                  <Typography variant="subtitle1" style={{ padding: theme.spacing(2) }}>
                    {translate('notifications.title')}
                  </Typography>
                </div>
                <Divider />
                <Box style={{ maxHeight: 380, overflow: 'auto' }}>
                  {notifications.length > 0 ? (
                    notifications.map(notification => (
                      <Box key={notification.id} style={mergedClasses.notificationItem}>
                        <Card style={mergedClasses.notificationCard} elevation={0}>
                          <CardHeader
                            title={
                              <Box display="flex" justifyContent="space-between" alignItems="center">
                                <Typography variant="subtitle2">
                                  {notification.title}
                                </Typography>
                                {!notification.seen && (
                                  <Box 
                                    width={8} 
                                    height={8} 
                                    borderRadius="50%" 
                                    style={mergedClasses.unseenBadge}
                                  />
                                )}
                              </Box>
                            }
                            subheader={notification.time}
                          />
                          <CardContent>
                            <Typography variant="body2">
                              {notification.content}
                            </Typography>
                          </CardContent>
                        </Card>
                      </Box>
                    ))
                  ) : (
                    <Box style={mergedClasses.noNotifications}>
                      <Typography variant="body1">
                        {translate('notifications.empty')}
                      </Typography>
                    </Box>
                  )}
                </Box>
                <Divider />
                <Box display="flex" justifyContent="center" p={1}>
                  <Button size="small" color="primary">
                    {translate('notifications.viewAll')}
                  </Button>
                </Box>
              </Popover>
            </>
          )}
          
          {/* 国际化切换 */}
          {showLanguageSwitch && (
            <>
              <Tooltip title={translate('header.language')}>
                <IconButton 
                  color="inherit" 
                  style={mergedClasses.headerIcon}
                  onClick={handleLanguageMenuOpen}
                >
                  <LanguageToggleIcon currentLanguage={currentLanguage} />
                </IconButton>
              </Tooltip>
              
              <Menu
                anchorEl={languageAnchorEl}
                keepMounted
                open={Boolean(languageAnchorEl)}
                onClose={handleLanguageMenuClose}
                PaperProps={{
                  style: {
                    width: 180,
                    padding: '4px 0',
                  }
                }}
              >
                {languages.map(lang => (
                  <MenuItem 
                    key={lang.code}
                    onClick={() => handleLanguageSelect(lang.code)} 
                    selected={currentLanguage === lang.code}
                    style={{ 
                      padding: '10px 16px',
                      borderLeft: currentLanguage === lang.code ? '3px solid #1976d2' : '3px solid transparent' 
                    }}
                  >
                    <Box display="flex" alignItems="center" width="100%">
                      <Box 
                        mr={1.5} 
                        width={24} 
                        height={24} 
                        display="flex" 
                        alignItems="center" 
                        justifyContent="center"
                        style={{ 
                          borderRadius: '50%',
                          backgroundColor: 'rgba(0, 0, 0, 0.05)'
                        }}
                      >
                        <Typography variant="caption" style={{ fontWeight: 'bold' }}>
                          {lang.code === 'zh' ? '中' : 'EN'}
                        </Typography>
                      </Box>
                      <Box flex={1}>
                        {translate(`language.${lang.code === 'zh' ? 'chinese' : 'english'}`)}
                      </Box>
                      {currentLanguage === lang.code && (
                        <Box ml={1} display="flex" alignItems="center">
                          <CheckIcon fontSize="small" color="primary" />
                        </Box>
                      )}
                    </Box>
                  </MenuItem>
                ))}
              </Menu>
            </>
          )}
          
          {/* 帮助按钮 */}
          {showHelp && (
            <Tooltip title={translate('header.help')}>
              <IconButton 
                color="inherit"
                style={mergedClasses.headerIcon}
                onClick={onHelpClick}
              >
                <HelpIcon />
              </IconButton>
            </Tooltip>
          )}
          
          {/* 个人头像 */}
          {showProfile && (
            <>
              <IconButton
                edge="end"
                aria-label="account of current user"
                aria-controls="menu-appbar"
                aria-haspopup="true"
                onClick={handleProfileMenuOpen}
                color="inherit"
                style={mergedClasses.avatarButton}
              >
                <Avatar style={mergedClasses.avatar}>
                  <AccountIcon />
                </Avatar>
              </IconButton>
              
              <Menu
                id="menu-appbar"
                anchorEl={anchorEl}
                keepMounted
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
              >
                <MenuItem onClick={handleProfileEdit}>
                  <ListItemIcon>
                    <PersonIcon fontSize="small" />
                  </ListItemIcon>
                  <Typography variant="inherit">{translate('profile.info')}</Typography>
                </MenuItem>
                <MenuItem onClick={handleSettings}>
                  <ListItemIcon>
                    <SettingsIcon fontSize="small" />
                  </ListItemIcon>
                  <Typography variant="inherit">{translate('profile.settings')}</Typography>
                </MenuItem>
                <Divider />
                <MenuItem onClick={handleLogout}>
                  <ListItemIcon>
                    <LogoutIcon fontSize="small" />
                  </ListItemIcon>
                  <Typography variant="inherit">{translate('profile.logout')}</Typography>
                </MenuItem>
              </Menu>
            </>
          )}
        </div>
      </Toolbar>
    </AppBar>
  );
};

export default AppHeader;