import React, { useState, useEffect } from 'react';
import { makeStyles } from '@material-ui/core/styles';
import { useSelector, useDispatch } from 'react-redux';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Avatar,
  Menu,
  MenuItem,
  Tooltip,
  useMediaQuery,
  useTheme,
  Badge,
  Tabs,
  Tab,
  Box,
  Chip,
  Checkbox,
  Button
} from '@material-ui/core';
import {
   Menu as MenuIcon,
   ChevronLeft as ChevronLeftIcon,
   ExitToApp as LogoutIcon,
   Translate as TranslateIcon,
   Help as HelpIcon,
   Home as HomeIcon,
   Code as LowCodeIcon,
   Category as CategoryIcon,
   AccountCircle as AccountIcon,
   ImportExport as ApiIcon,
   Notifications as NotificationsIcon,
   Person as PersonIcon,
   Storage as StorageIcon,
   Assignment as AssignmentIcon,
   Timeline as TimelineIcon,
   DoneAll as DoneAllIcon,
   DeleteSweep as DeleteSweepIcon,
   Check as CheckIcon,
   Delete as DeleteIcon,
   Flag as FlagIcon
 } from '@material-ui/icons';
import { useLocation, useHistory } from 'react-router-dom';
import clsx from 'clsx';
import HelpCenterModal from './HelpCenterModal';
import Footer from './Footer';

// Redux 
import { setDrawerOpen, setLanguage } from '../redux/slices/uiSlice';
import { logout } from '../redux/slices/authSlice';
import { 
  fetchNotifications, 
  markAllAsSeen, 
  markAsSeen,
  deleteNotification,
  clearAllNotifications,
  createNotification,
  selectNotifications, 
  selectUnseenCount 
} from '../redux/slices/notificationSlice';

const drawerWidth = 240;

const useStyles = makeStyles((theme) => ({
  root: {
    display: 'flex',
    minHeight: '100vh',
    flexDirection: 'column',
  },
  mainContainer: {
    display: 'flex',
    flex: 1,
  },
  appBar: {
    zIndex: theme.zIndex.drawer + 1,
    transition: theme.transitions.create(['width', 'margin'], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
  },
  appBarShift: {
    marginLeft: drawerWidth,
    width: `calc(100% - ${drawerWidth}px)`,
    transition: theme.transitions.create(['width', 'margin'], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
  },
  menuButton: {
    marginRight: 36,
  },
  drawer: {
    width: drawerWidth,
    flexShrink: 0,
    whiteSpace: 'nowrap',
  },
  drawerOpen: {
    width: drawerWidth,
    transition: theme.transitions.create('width', {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
  },
  drawerClose: {
    transition: theme.transitions.create('width', {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
    overflowX: 'hidden',
    width: theme.spacing(7) + 1,
    [theme.breakpoints.up('sm')]: {
      width: theme.spacing(9) + 1,
    },
  },
  toolbar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    padding: theme.spacing(0, 1),
    ...theme.mixins.toolbar,
  },
  content: {
    flexGrow: 1,
    padding: theme.spacing(3),
  },
  title: {
    display: 'flex',
    alignItems: 'center',
    flexGrow: 1,
  },
  logo: {
    marginRight: theme.spacing(1),
  },
  headerActions: {
    display: 'flex',
    alignItems: 'center',
  },
  avatar: {
    width: 32,
    height: 32,
    backgroundColor: theme.palette.primary.main,
  },
}));

function Layout({ children }) {
  const classes = useStyles();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const dispatch = useDispatch();
  const location = useLocation();
  const history = useHistory();
  
  const { drawerOpen, language } = useSelector(state => state.ui);
  const { user } = useSelector(state => state.auth);
  const notifications = useSelector(selectNotifications);
  const unseenCount = useSelector(selectUnseenCount);
  const { loading, error } = useSelector(state => state.notifications);
  
  const [anchorEl, setAnchorEl] = useState(null);
  const [languageAnchorEl, setLanguageAnchorEl] = useState(null);
  const [notificationAnchorEl, setNotificationAnchorEl] = useState(null);
  const [helpModalOpen, setHelpModalOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [selectedIds, setSelectedIds] = useState([]);
  const [autoPushEnabled] = useState(true);

  useEffect(() => {
    dispatch(fetchNotifications());
  }, [dispatch]);

  useEffect(() => {
    if (!autoPushEnabled) return;
    const categories = ['system', 'update', 'feature', 'general'];
    const priorities = ['high', 'medium', 'low'];
    const interval = setInterval(() => {
      const randCat = categories[Math.floor(Math.random() * categories.length)];
      const randPri = priorities[Math.floor(Math.random() * priorities.length)];
      dispatch(createNotification({
        title: '实时通知',
        content: `来自 ${randCat} 类别的新消息（优先级：${randPri}）`,
        category: randCat,
        priority: randPri
      }));
    }, 45000);
    return () => clearInterval(interval);
  }, [dispatch, autoPushEnabled]);
  const handleDrawerOpen = () => {
    dispatch(setDrawerOpen(true));
  };

  const handleDrawerClose = () => {
    dispatch(setDrawerOpen(false));
  };

  const handleMenuOpen = (event) => {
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

  const handleLanguageSelect = (lang) => {
    dispatch(setLanguage(lang));
    handleLanguageMenuClose();
  };

  const handleNotificationMenuOpen = (event) => {
    setNotificationAnchorEl(event.currentTarget);
    // 不再在打开时自动标记全部已读，改为用户主动操作
  };

  const handleNotificationMenuClose = () => {
     setNotificationAnchorEl(null);
   };

  // 选择与批量操作
  const toggleSelection = (id) => {
    setSelectedIds((prev) => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };
  const bulkMarkSelectedAsRead = () => {
    selectedIds.forEach((id) => dispatch(markAsSeen(id)));
    setSelectedIds([]);
  };
  const bulkDeleteSelected = () => {
    selectedIds.forEach((id) => dispatch(deleteNotification(id)));
    setSelectedIds([]);
  };
  const categories = ['all', ...Array.from(new Set((notifications || []).map(n => n.category || n.type)))];
  const filtered = (notifications || []).filter((n) => {
    const category = n.category || n.type;
    const passCategory = activeCategory === 'all' || category === activeCategory;
    const passPriority = priorityFilter === 'all' || (n.priority || 'low') === priorityFilter;
    return passCategory && passPriority;
  });

  const handleLogout = () => {
    handleMenuClose();
    dispatch(logout());
    history.push('/');
  };

  const handleEditProfile = () => {
    handleMenuClose();
    history.push('/profile');
  };

  const handleNavigate = (path) => {
    history.push(path);
    if (isMobile) {
      dispatch(setDrawerOpen(false));
    }
  };

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === path;
    }
    return location.pathname.startsWith(path);
  };

  const menuGroups = [
    {
      title: '主要功能',
      items: [
        { text: '首页', icon: <HomeIcon />, path: '/' },
        { text: 'API管理', icon: <ApiIcon />, path: '/api-dashboard' },
        { text: '数据集管理', icon: <StorageIcon />, path: '/dataset-dashboard' },
        { text: '用户管理', icon: <PersonIcon />, path: '/user-dashboard' },
      ]
    },
    {
      title: '管理中心',
      items: [
        { text: '管理控制台', icon: <AssignmentIcon />, path: '/admin' },
      ]
    },
    {
      title: '工具',
      items: [
        { text: '低代码构建器', icon: <LowCodeIcon />, path: '/lowcode' },
      ]
    }
  ];

  return (
    <div className={classes.root}>
      <AppBar
        position="fixed"
        className={clsx(classes.appBar, {
          [classes.appBarShift]: drawerOpen && !isMobile,
        })}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="toggle drawer"
            onClick={drawerOpen ? handleDrawerClose : handleDrawerOpen}
            edge="start"
            className={classes.menuButton}
          >
            {drawerOpen ? <ChevronLeftIcon /> : <MenuIcon />}
          </IconButton>
          <div className={classes.title}>
            <ApiIcon className={classes.logo} />
            <Typography variant="h6" noWrap>
              API 平台
            </Typography>
          </div>
          
          <div className={classes.headerActions}>
            <Tooltip title="消息通知">
              <IconButton 
                onClick={handleNotificationMenuOpen}
                color="inherit"
              >
                <Badge badgeContent={unseenCount} color="error" overlap="rectangular">
                  <NotificationsIcon />
                </Badge>
              </IconButton>
            </Tooltip>
            
            <Tooltip title="切换语言">
              <IconButton 
                onClick={handleLanguageMenuOpen}
                color="inherit"
              >
                <TranslateIcon />
              </IconButton>
            </Tooltip>
            
            <Tooltip title="帮助中心">
              <IconButton 
                color="inherit"
                onClick={() => setHelpModalOpen(true)}
              >
                <HelpIcon />
              </IconButton>
            </Tooltip>
            
            <Tooltip title="个人中心">
              <IconButton
                onClick={handleMenuOpen}
                color="inherit"
              >
                <Avatar className={classes.avatar}>
                  {user?.name?.charAt(0) || 'A'}
                </Avatar>
              </IconButton>
            </Tooltip>
            
            <Menu
              anchorEl={anchorEl}
              keepMounted
              open={Boolean(anchorEl)}
              onClose={handleMenuClose}
            >
              <MenuItem onClick={handleEditProfile}>
                <AccountIcon style={{ marginRight: 8 }} />
                个人资料
              </MenuItem>
              <MenuItem onClick={handleLogout}>
                <LogoutIcon style={{ marginRight: 8 }} />
                退出登录
              </MenuItem>
            </Menu>
            
            <Menu
               anchorEl={notificationAnchorEl}
               keepMounted
               open={Boolean(notificationAnchorEl)}
               onClose={handleNotificationMenuClose}
               PaperProps={{ style: { width: isMobile ? '90vw' : 420, maxHeight: isMobile ? '60vh' : 480, overflowY: 'auto' } }}
             >
               <Box px={2} pt={1}>
                {loading && (
                  <Box px={1} py={0.5}>
                    <Typography variant="caption" color="textSecondary">正在加载通知...</Typography>
                  </Box>
                )}
                {error && (
                  <Box px={1} py={0.5} display="flex" alignItems="center" gridGap={8}>
                    <Typography variant="caption" style={{ color: '#d32f2f' }}>加载失败：{String(error)}</Typography>
                    <Button size="small" color="primary" onClick={() => dispatch(fetchNotifications())}>重试</Button>
                  </Box>
                )}
                 <Tabs
                   value={activeCategory}
                   onChange={(e, val) => { setActiveCategory(val); setSelectedIds([]); }}
                   indicatorColor="primary"
                   textColor="primary"
                   variant="scrollable"
                   scrollButtons="auto"
                 >
                  {categories.map(cat => (
                    <Tab key={cat} label={cat === 'all' ? '全部' : cat} value={cat} />
                  ))}
                </Tabs>
                <Box display="flex" alignItems="center" justifyContent="space-between" mt={1} mb={1}>
                  <Box display="flex" alignItems="center" gridGap={8}>
                    <Chip
                      label="全部"
                      color={priorityFilter === 'all' ? 'primary' : 'default'}
                      size="small"
                      onClick={() => { setPriorityFilter('all'); setSelectedIds([]); }}
                    />
                    <Chip
                      icon={<FlagIcon style={{ color: '#d32f2f' }} />}
                      label="高优先级"
                      color={priorityFilter === 'high' ? 'primary' : 'default'}
                      size="small"
                      onClick={() => { setPriorityFilter('high'); setSelectedIds([]); }}
                    />
                    <Chip
                      icon={<FlagIcon style={{ color: '#f9a825' }} />}
                      label="中优先级"
                      color={priorityFilter === 'medium' ? 'primary' : 'default'}
                      size="small"
                      onClick={() => { setPriorityFilter('medium'); setSelectedIds([]); }}
                    />
                    <Chip
                      icon={<FlagIcon style={{ color: '#388e3c' }} />}
                      label="低优先级"
                      color={priorityFilter === 'low' ? 'primary' : 'default'}
                      size="small"
                      onClick={() => { setPriorityFilter('low'); setSelectedIds([]); }}
                    />
                  </Box>
                  <Box display="flex" alignItems="center">
                    <Tooltip title="批量标记已读">
                      <span style={{ display: 'inline-block' }}>
                        <IconButton size="small" onClick={bulkMarkSelectedAsRead} disabled={selectedIds.length === 0}>
                          <DoneAllIcon />
                        </IconButton>
                      </span>
                    </Tooltip>
                    <Tooltip title="批量删除">
                      <span style={{ display: 'inline-block' }}>
                        <IconButton size="small" onClick={bulkDeleteSelected} disabled={selectedIds.length === 0}>
                          <DeleteSweepIcon />
                        </IconButton>
                      </span>
                    </Tooltip>
                    <Tooltip title="全部标记已读">
                      <IconButton size="small" onClick={() => dispatch(markAllAsSeen())}>
                        <DoneAllIcon color="primary" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="清空全部">
                      <IconButton size="small" onClick={() => dispatch(clearAllNotifications())}>
                        <DeleteSweepIcon color="secondary" />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </Box>
              </Box>
              {filtered && filtered.length > 0 ? (
                filtered.map((n) => (
                  <MenuItem key={n.id} dense divider>
                    <Box display="flex" alignItems="flex-start" width="100%">
                      <Checkbox
                        checked={selectedIds.includes(n.id)}
                        onChange={() => toggleSelection(n.id)}
                        color="primary"
                        size="small"
                      />
                      <Box display="flex" flexDirection="column" flex={1} ml={1}>
                        <Box display="flex" alignItems="center" justifyContent="space-between">
                          <Typography variant="subtitle2" style={{ fontWeight: 600 }}>
                            {n.title}
                          </Typography>
                          <Box display="flex" alignItems="center" gridGap={8}>
                            <Chip
                              label={(n.category || n.type) || 'general'}
                              size="small"
                              variant="outlined"
                            />
                            <Chip
                              label={(n.priority || 'low').toUpperCase()}
                              size="small"
                              style={{
                                backgroundColor: n.priority === 'high' ? '#fdecea' : n.priority === 'medium' ? '#fff7e6' : '#e8f5e9',
                                color: n.priority === 'high' ? '#d32f2f' : n.priority === 'medium' ? '#f57c00' : '#2e7d32'
                              }}
                            />
                          </Box>
                        </Box>
                        <Typography variant="body2" color="textSecondary">{n.content}</Typography>
                        <Box display="flex" alignItems="center" justifyContent="space-between" mt={0.5}>
                          <Typography variant="caption" color="textSecondary">{n.time}</Typography>
                          <Box display="flex" alignItems="center">
                            {!n.seen && (
                              <Tooltip title="标记已读">
                                <IconButton size="small" onClick={(e) => { e.stopPropagation(); dispatch(markAsSeen(n.id)); }}>
                                  <CheckIcon />
                                </IconButton>
                              </Tooltip>
                            )}
                            <Tooltip title="删除">
                              <IconButton size="small" onClick={(e) => { e.stopPropagation(); dispatch(deleteNotification(n.id)); }}>
                                <DeleteIcon />
                              </IconButton>
                            </Tooltip>
                          </Box>
                        </Box>
                      </Box>
                    </Box>
                  </MenuItem>
                ))
              ) : (
                <MenuItem disabled>暂无符合当前筛选条件的通知</MenuItem>
              )}
            </Menu>
            <Menu
              anchorEl={languageAnchorEl}
              keepMounted
              open={Boolean(languageAnchorEl)}
              onClose={handleLanguageMenuClose}
            >
              <MenuItem 
                onClick={() => handleLanguageSelect('zh')} 
                selected={language === 'zh'}
              >
                中文
              </MenuItem>
              <MenuItem 
                onClick={() => handleLanguageSelect('en')}
                selected={language === 'en'}
              >
                English
              </MenuItem>
            </Menu>
          </div>
        </Toolbar>
      </AppBar>
      
      <div className={classes.mainContainer}>
        <Drawer
          variant={isMobile ? "temporary" : "permanent"}
          className={clsx(classes.drawer, {
            [classes.drawerOpen]: drawerOpen,
            [classes.drawerClose]: !drawerOpen,
          })}
          classes={{
            paper: clsx({
              [classes.drawerOpen]: drawerOpen,
              [classes.drawerClose]: !drawerOpen,
            }),
          }}
          open={drawerOpen}
          onClose={handleDrawerClose}
        >
          <div className={classes.toolbar} />
          <Divider />
          <List>
            {menuGroups.map((group, groupIndex) => (
              <React.Fragment key={groupIndex}>
                {group.title && (
                  <Typography 
                    variant="caption" 
                    style={{
                      padding: '8px 16px',
                      display: 'block',
                      color: theme.palette.text.secondary,
                      textTransform: 'uppercase',
                      letterSpacing: 1,
                      fontWeight: 500,
                      marginTop: groupIndex > 0 ? theme.spacing(2) : 0
                    }}
                  >
                    {group.title}
                  </Typography>
                )}
                {group.items.map((item) => (
                  <ListItem 
                    button 
                    key={item.text}
                    onClick={() => handleNavigate(item.path)}
                    selected={isActive(item.path)}
                  >
                    <ListItemIcon>{item.icon}</ListItemIcon>
                    <ListItemText primary={item.text} />
                  </ListItem>
                ))}
                {groupIndex < menuGroups.length - 1 && <Divider />}
              </React.Fragment>
            ))}
          </List>
        </Drawer>
        
        <main className={classes.content}>
          <div className={classes.toolbar} />
          {children}
        </main>
      </div>
      
      <Footer />
      
      <HelpCenterModal 
        open={helpModalOpen} 
        onClose={() => setHelpModalOpen(false)} 
      />
    </div>
  );
}

export default Layout;