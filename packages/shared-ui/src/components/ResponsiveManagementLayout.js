/**
 * 响应式管理布局组件
 * 优化页面结构、信息密度和视觉动线
 */

import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Grid,
  Paper,
  Hidden,
  useMediaQuery,
  Fab,
  Zoom,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Badge,
  Avatar,
  Menu,
  MenuItem,
  Drawer,
  useTheme
} from '@material-ui/core';
import {
  Menu as MenuIcon,
  Notifications as NotificationsIcon,
  AccountCircle as AccountIcon,
  KeyboardArrowUp as ScrollTopIcon,
  Add as AddIcon
} from '@material-ui/icons';
import { makeStyles } from '@material-ui/core/styles';
import { ModernSidebar, ModernPageHeader } from './ModernManagementUI';

// 响应式布局样式
const useResponsiveStyles = makeStyles((theme) => ({
  root: {
    display: 'flex',
    minHeight: '100vh',
    backgroundColor: theme.palette.background.default,
  },
  
  // 应用栏
  appBar: {
    zIndex: theme.zIndex.drawer + 1,
    backgroundColor: theme.palette.background.paper,
    color: theme.palette.text.primary,
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
    borderBottom: `1px solid ${theme.palette.divider}`,
  },
  
  // 侧边栏
  drawer: {
    [theme.breakpoints.up('lg')]: {
      width: 280,
      flexShrink: 0,
    },
  },
  
  drawerPaper: {
    width: 280,
    backgroundColor: theme.palette.background.paper,
    borderRight: 'none',
    boxShadow: '2px 0 8px rgba(0, 0, 0, 0.1)',
  },
  
  // 主内容区域
  content: {
    flexGrow: 1,
    display: 'flex',
    flexDirection: 'column',
    minWidth: 0, // 防止内容溢出
  },
  
  // 工具栏占位
  toolbar: theme.mixins.toolbar,
  
  // 主要内容容器
  main: {
    flexGrow: 1,
    padding: theme.spacing(0),
    [theme.breakpoints.up('sm')]: {
      padding: theme.spacing(2),
    },
    [theme.breakpoints.up('md')]: {
      padding: theme.spacing(3),
    },
  },
  
  // 内容区域
  contentArea: {
    maxWidth: '100%',
    margin: '0 auto',
    padding: theme.spacing(2),
    [theme.breakpoints.up('sm')]: {
      padding: theme.spacing(3),
    },
    [theme.breakpoints.up('lg')]: {
      padding: theme.spacing(4),
    },
  },
  
  // 卡片网格
  cardGrid: {
    marginTop: theme.spacing(2),
    '& .MuiGrid-item': {
      display: 'flex',
    },
  },
  
  // 响应式卡片
  responsiveCard: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    borderRadius: 16,
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 8px 30px rgba(0, 0, 0, 0.12)',
    },
  },
  
  // 浮动操作按钮
  fab: {
    position: 'fixed',
    bottom: theme.spacing(2),
    right: theme.spacing(2),
    zIndex: theme.zIndex.speedDial,
  },
  
  // 回到顶部按钮
  scrollTop: {
    position: 'fixed',
    bottom: theme.spacing(10),
    right: theme.spacing(2),
    zIndex: theme.zIndex.speedDial - 1,
  },
  
  // 移动端优化
  mobileOptimized: {
    [theme.breakpoints.down('sm')]: {
      padding: theme.spacing(1),
      '& .MuiCard-root': {
        margin: theme.spacing(0.5, 0),
      },
      '& .MuiTypography-h4': {
        fontSize: '1.5rem',
      },
      '& .MuiTypography-h5': {
        fontSize: '1.25rem',
      },
    },
  },
  
  // 平板优化
  tabletOptimized: {
    [theme.breakpoints.between('sm', 'md')]: {
      '& .MuiGrid-spacing-xs-3 > .MuiGrid-item': {
        padding: theme.spacing(1.5),
      },
    },
  },
  
  // 桌面优化
  desktopOptimized: {
    [theme.breakpoints.up('lg')]: {
      '& .MuiContainer-maxWidthLg': {
        maxWidth: '1400px',
      },
    },
  },
}));

// 响应式头部组件
const ResponsiveHeader = ({ 
  title, 
  onMenuClick, 
  showMenuButton,
  notifications = 0,
  user,
  onNotificationClick,
  onProfileClick
}) => {
  const classes = useResponsiveStyles();
  const [anchorEl, setAnchorEl] = useState(null);
  
  return (
    <AppBar position="fixed" className={classes.appBar}>
      <Toolbar>
        {showMenuButton && (
          <IconButton
            edge="start"
            color="inherit"
            aria-label="menu"
            onClick={onMenuClick}
            style={{ marginRight: 16 }}
          >
            <MenuIcon />
          </IconButton>
        )}
        
        <Typography variant="h6" style={{ flexGrow: 1, fontWeight: 600 }}>
          {title}
        </Typography>
        
        <Box display="flex" alignItems="center" gap={1}>
          <IconButton color="inherit" onClick={onNotificationClick}>
            <Badge badgeContent={notifications} color="error">
              <NotificationsIcon />
            </Badge>
          </IconButton>
          
          <IconButton
            color="inherit"
            onClick={(e) => setAnchorEl(e.currentTarget)}
          >
            <Avatar 
              src={user?.avatar} 
              alt={user?.name}
              style={{ width: 32, height: 32 }}
            >
              {user?.name?.charAt(0)}
            </Avatar>
          </IconButton>
          
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={() => setAnchorEl(null)}
          >
            <MenuItem onClick={onProfileClick}>个人资料</MenuItem>
            <MenuItem onClick={() => setAnchorEl(null)}>设置</MenuItem>
            <MenuItem onClick={() => setAnchorEl(null)}>退出登录</MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

// 回到顶部组件
const ScrollToTop = () => {
  const classes = useResponsiveStyles();
  const [show, setShow] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      setShow(window.scrollY > 300);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  return (
    <Zoom in={show}>
      <Fab
        className={classes.scrollTop}
        size="small"
        color="primary"
        onClick={scrollToTop}
      >
        <ScrollTopIcon />
      </Fab>
    </Zoom>
  );
};

// 响应式网格容器
export const ResponsiveGrid = ({ children, spacing = 3, ...props }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));
  
  const responsiveSpacing = isMobile ? 2 : isTablet ? 2 : spacing;
  
  return (
    <Grid container spacing={responsiveSpacing} {...props}>
      {children}
    </Grid>
  );
};

// 响应式卡片容器
export const ResponsiveCard = ({ children, elevation = 1, ...props }) => {
  const classes = useResponsiveStyles();
  
  return (
    <Paper className={classes.responsiveCard} elevation={elevation} {...props}>
      {children}
    </Paper>
  );
};

// 主要的响应式布局组件
export const ResponsiveManagementLayout = ({
  title = "管理控制台",
  navigation = [],
  currentPath = "/",
  children,
  user,
  notifications = 0,
  onNotificationClick,
  onProfileClick,
  fabAction,
  fabIcon = <AddIcon />,
  showFab = false,
  maxWidth = 'xl',
  // 新增：控制是否显示头部和侧边栏，以避免与主布局重复
  showHeader = true,
  showSidebar = true
}) => {
  const classes = useResponsiveStyles();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileOpen, setMobileOpen] = useState(false);
  
  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };
  
  return (
    <Box className={`${classes.root} ${classes.mobileOptimized} ${classes.tabletOptimized} ${classes.desktopOptimized}`}>
      {/* 头部导航（可选） */}
      {showHeader && (
        <ResponsiveHeader
          title={title}
          onMenuClick={handleDrawerToggle}
          showMenuButton={isMobile && showSidebar}
          notifications={notifications}
          user={user}
          onNotificationClick={onNotificationClick}
          onProfileClick={onProfileClick}
        />
      )}
      
      {/* 侧边栏（可选） */}
      {showSidebar && (
        <nav className={classes.drawer}>
          {/* 移动端抽屉 */}
          <Hidden lgUp implementation="css">
            <Drawer
              variant="temporary"
              open={mobileOpen}
              onClose={handleDrawerToggle}
              classes={{ paper: classes.drawerPaper }}
              ModalProps={{ keepMounted: true }}
            >
              {showHeader && <div className={classes.toolbar} />}
              <ModernSidebar
                navigation={navigation}
                currentPath={currentPath}
                variant="temporary"
              />
            </Drawer>
          </Hidden>
          
          {/* 桌面端固定侧边栏 */}
          <Hidden mdDown implementation="css">
            <Drawer
              classes={{ paper: classes.drawerPaper }}
              variant="permanent"
              open
            >
              {showHeader && <div className={classes.toolbar} />}
              <ModernSidebar
                navigation={navigation}
                currentPath={currentPath}
                variant="permanent"
              />
            </Drawer>
          </Hidden>
        </nav>
      )}
      
      {/* 主内容区域 */}
      <main className={classes.content}>
        {showHeader && <div className={classes.toolbar} />}
        
        <Container maxWidth={maxWidth} className={classes.contentArea}>
          {children}
        </Container>
      </main>
      
      {/* 浮动操作按钮 */}
      {showFab && fabAction && (
        <Fab
          className={classes.fab}
          color="primary"
          onClick={fabAction}
        >
          {fabIcon}
        </Fab>
      )}
      
      {/* 回到顶部按钮 */}
      <ScrollToTop />
    </Box>
  );
};

// 响应式数据展示组件
export const ResponsiveDataDisplay = ({ 
  data, 
  renderCard, 
  renderTable,
  viewMode = 'auto', // 'card', 'table', 'auto'
  loading = false,
  empty = false,
  emptyComponent
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));
  
  // 自动选择显示模式
  const actualViewMode = viewMode === 'auto' 
    ? (isMobile ? 'card' : 'table')
    : viewMode;
  
  if (loading) {
    return (
      <ResponsiveGrid>
        {Array.from({ length: 6 }).map((_, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <ResponsiveCard>
              <Box p={2}>
                <Box height={20} bgcolor="grey.300" mb={1} borderRadius={1} />
                <Box height={16} bgcolor="grey.200" mb={1} borderRadius={1} />
                <Box height={16} bgcolor="grey.200" width="60%" borderRadius={1} />
              </Box>
            </ResponsiveCard>
          </Grid>
        ))}
      </ResponsiveGrid>
    );
  }
  
  if (empty) {
    return emptyComponent || (
      <Box textAlign="center" py={8}>
        <Typography variant="h6" color="textSecondary">
          暂无数据
        </Typography>
      </Box>
    );
  }
  
  if (actualViewMode === 'card') {
    return (
      <ResponsiveGrid>
        {data.map((item, index) => (
          <Grid 
            item 
            xs={12} 
            sm={6} 
            md={4} 
            lg={3}
            key={item.id || index}
          >
            {renderCard ? renderCard(item, index) : (
              <ResponsiveCard>
                <Box p={2}>
                  <Typography variant="h6">{item.title || item.name}</Typography>
                  <Typography variant="body2" color="textSecondary">
                    {item.description}
                  </Typography>
                </Box>
              </ResponsiveCard>
            )}
          </Grid>
        ))}
      </ResponsiveGrid>
    );
  }
  
  return renderTable ? renderTable(data) : null;
};

// 响应式统计面板
export const ResponsiveStatsPanel = ({ stats }) => {
  return (
    <ResponsiveGrid>
      {stats.map((stat, index) => (
        <Grid item xs={12} sm={6} md={3} key={index}>
          <ResponsiveCard>
            <Box p={3} textAlign="center">
              {stat.icon && (
                <Box mb={2}>
                  {stat.icon}
                </Box>
              )}
              <Typography variant="h4" component="div" gutterBottom>
                {stat.value}
              </Typography>
              <Typography variant="body2" color="textSecondary">
                {stat.label}
              </Typography>
              {stat.trend && (
                <Typography variant="caption" color={stat.trend > 0 ? 'primary' : 'error'}>
                  {stat.trend > 0 ? '+' : ''}{stat.trend}%
                </Typography>
              )}
            </Box>
          </ResponsiveCard>
        </Grid>
      ))}
    </ResponsiveGrid>
  );
};

export default ResponsiveManagementLayout;