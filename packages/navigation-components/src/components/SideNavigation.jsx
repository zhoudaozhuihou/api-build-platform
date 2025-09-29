import React from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Typography,
  Box,
  Collapse,
  useTheme,
  useMediaQuery,
  IconButton,
  Tooltip
} from '@material-ui/core';
import {
  ExpandLess,
  ExpandMore,
  ChevronRight,
  ChevronLeft,
  Menu as MenuIcon
} from '@material-ui/icons';
import { makeStyles } from '@material-ui/core/styles';
import { DRAWER_WIDTH } from '../constants/navigationConstants';
import { isPathActive, filterMenuItems } from '../utils/navigationUtils';

const useStyles = makeStyles((theme) => ({
  drawer: {
    width: (props) => props.collapsed ? 64 : DRAWER_WIDTH,
    flexShrink: 0,
    transition: theme.transitions.create('width', {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
    [theme.breakpoints.down('md')]: {
      width: 0,
    },
  },
  drawerPaper: {
    width: (props) => props.collapsed ? 64 : DRAWER_WIDTH,
    backgroundColor: '#ffffff',
    borderRight: '1px solid #e8eaed',
    boxShadow: '2px 0 8px rgba(0,0,0,0.1)',
    transition: theme.transitions.create('width', {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
    overflowX: 'hidden',
    [theme.breakpoints.down('md')]: {
      width: '280px',
    },
    [theme.breakpoints.down('sm')]: {
      width: '100vw',
    },
  },
  drawerHeader: {
    display: 'flex',
    alignItems: 'center',
    padding: theme.spacing(0, 1),
    ...theme.mixins.toolbar,
    justifyContent: 'flex-end',
    borderBottom: '1px solid #e8eaed',
  },
  collapseButton: {
    position: 'absolute',
    right: theme.spacing(1),
    top: '50%',
    transform: 'translateY(-50%)',
    zIndex: 1,
    backgroundColor: '#ffffff',
    border: '1px solid #e8eaed',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    '&:hover': {
      backgroundColor: '#f8f9fa',
    },
  },
  menuSection: {
    padding: (props) => props.collapsed ? theme.spacing(0.5) : theme.spacing(1.5, 2),
    backgroundColor: '#f8f9fa',
    borderBottom: '1px solid #e8eaed',
    marginBottom: theme.spacing(0.5),
    display: (props) => props.collapsed ? 'none' : 'block',
  },
  menuSectionTitle: {
    fontSize: '0.75rem',
    fontWeight: 700,
    color: '#5f6368',
    textTransform: 'uppercase',
    letterSpacing: '0.8px',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
  },
  listItem: {
    paddingLeft: (props) => props.collapsed ? theme.spacing(1) : theme.spacing(2),
    paddingRight: (props) => props.collapsed ? theme.spacing(1) : theme.spacing(2),
    paddingTop: theme.spacing(1.25),
    paddingBottom: theme.spacing(1.25),
    margin: theme.spacing(0.25, 1),
    borderRadius: theme.spacing(1),
    transition: 'all 0.2s ease-in-out',
    justifyContent: (props) => props.collapsed ? 'center' : 'flex-start',
    '&:hover': {
      backgroundColor: '#f1f3f4',
      transform: (props) => props.collapsed ? 'none' : 'translateX(2px)',
    },
  },
  activeListItem: {
    backgroundColor: '#e8f0fe',
    borderLeft: '4px solid #1a73e8',
    fontWeight: 600,
    '&:hover': {
      backgroundColor: '#e8f0fe',
      transform: 'none',
    },
    '& .MuiListItemIcon-root': {
      color: '#1a73e8',
    },
    '& .MuiListItemText-primary': {
      color: '#1a73e8',
      fontWeight: 600,
    },
  },
  listItemIcon: {
    minWidth: 40,
    color: '#5f6368',
    transition: 'color 0.2s ease-in-out',
  },
  activeListItemIcon: {
    color: '#ffffff',
  },
  listItemText: {
    '& .MuiListItemText-primary': {
      fontSize: '0.875rem',
      fontWeight: 500,
      color: '#202124',
      lineHeight: 1.4,
    },
  },
  nestedListItem: {
    paddingLeft: theme.spacing(4),
    fontSize: '0.875rem',
    position: 'relative',
    '&:before': {
      content: '""',
      position: 'absolute',
      left: theme.spacing(2.5),
      top: '50%',
      width: '4px',
      height: '4px',
      backgroundColor: '#dadce0',
      borderRadius: '50%',
      transform: 'translateY(-50%)',
    },
  },
  expandIcon: {
    color: '#5f6368',
    transition: 'all 0.2s ease-in-out',
    '&:hover': {
      color: '#1a73e8',
    },
  },
  activeExpandIcon: {
    color: '#1a73e8',
    transform: 'scale(1.1)',
  },
}));

const MenuItem = ({ item, level = 0, parentKey = '', currentPath, expandedItems, onToggleExpand, onNavigate, translate, classes, enabledModules, permissions, collapsed = false }) => {
  const nodeRef = React.useRef(null);
  const isActive = isPathActive(currentPath, item.path);
  const hasChildren = item.children && item.children.length > 0;
  const isExpanded = expandedItems[item.id] || false;
  const itemKey = `${parentKey}-${item.id}`;

  // Check permissions and module enabled status
  if (!filterMenuItems([item], enabledModules, permissions).length) {
    return null;
  }

  const itemStyle = [
    classes.listItem,
    level > 0 && classes.nestedListItem,
    isActive && classes.activeListItem,
  ].filter(Boolean).join(' ');

  const iconStyle = [
    classes.listItemIcon,
    isActive && classes.activeListItemIcon,
  ].filter(Boolean).join(' ');

  return (
    <React.Fragment key={itemKey}>
      <Tooltip title={collapsed ? translate(item.textKey || item.text) : ''} placement="right" disableHoverListener={!collapsed}>
        <ListItem
          button
          className={itemStyle}
          onClick={() => {
            if (hasChildren) {
              onToggleExpand(item.id);
            } else {
              onNavigate(item.path, item);
            }
          }}
          role="menuitem"
          aria-expanded={hasChildren ? isExpanded : undefined}
          aria-current={isActive ? 'page' : undefined}
          tabIndex={0}
        >
          <ListItemIcon className={iconStyle}>
            {item.icon}
          </ListItemIcon>
          {!collapsed && (
            <ListItemText
              primary={translate(item.textKey || item.text)}
              className={classes.listItemText}
            />
          )}
          {hasChildren && !collapsed && (
            isExpanded ? (
              <ExpandLess className={`${classes.expandIcon} ${isActive ? classes.activeExpandIcon : ''}`} />
            ) : (
              <ExpandMore className={`${classes.expandIcon} ${isActive ? classes.activeExpandIcon : ''}`} />
            )
          )}
        </ListItem>
      </Tooltip>

      {hasChildren && !collapsed && (
        <Collapse in={isExpanded} timeout="auto" unmountOnExit>
          <List component="div" disablePadding role="menu" aria-label={`${item.text}子菜单`}>
            {item.children.map((child) => (
              <MenuItem
                key={child.id}
                item={child}
                level={level + 1}
                parentKey={itemKey}
                currentPath={currentPath}
                expandedItems={expandedItems}
                onToggleExpand={onToggleExpand}
                onNavigate={onNavigate}
                translate={translate}
                classes={classes}
                enabledModules={enabledModules}
                permissions={permissions}
                collapsed={collapsed}
              />
            ))}
          </List>
        </Collapse>
      )}
    </React.Fragment>
  );
};

/**
 * 侧边导航栏组件
 */
const SideNavigation = ({
  // 基础配置
  open = false,
  variant = 'persistent',
  anchor = 'left',
  
  // 样式类
  classes: propClasses = {},
  
  // 事件处理
  onClose,
  onNavigate,
  
  // 数据
  menuItems = [],
  adminMenuItems = [],
  currentPath = '/',
  
  // 权限和模块控制
  permissions = {},
  enabledModules = {},
  isAdmin = false,
  
  // 展开状态
  expandedItems = {},
  onToggleExpand,
  
  // 收缩状态
  collapsed = false,
  onToggleCollapse,
  
  // 翻译函数
  translate = (key, params) => {
    // 默认翻译映射
    const defaultTranslations = {
      'menu.home': '首页',
      'menu.api': 'API 管理',
      'menu.api.list': 'API 列表',
      'menu.api.create': '创建 API',
      'menu.api.catalog': 'API 目录',
      'menu.api.docs': 'API 文档',
      'menu.users': '用户管理',
      'menu.settings': '系统设置',
      'menu.logs': '日志管理',
      'menu.admin': '管理员功能',
      'menu.general': '常用功能',
      'menu.management': '管理功能'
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
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const classes = useStyles({ collapsed });
  
  // 默认样式类
  const defaultClasses = {
    drawer: {
      width: DRAWER_WIDTH,
      flexShrink: 0,
    },
    drawerPaper: {
      width: DRAWER_WIDTH,
      backgroundColor: '#f8f9fa',
      borderRight: '1px solid #e0e0e0',
    },
    drawerHeader: {
      display: 'flex',
      alignItems: 'center',
      padding: theme.spacing(0, 1),
      ...theme.mixins.toolbar,
      justifyContent: 'flex-end',
    },
    menuSection: {
      padding: theme.spacing(1, 2),
      backgroundColor: '#f0f0f0',
      borderBottom: '1px solid #e0e0e0',
    },
    menuSectionTitle: {
      fontSize: '0.75rem',
      fontWeight: 600,
      color: '#666',
      textTransform: 'uppercase',
      letterSpacing: '0.5px',
    },
    listItem: {
      borderRadius: theme.spacing(1),
      margin: theme.spacing(0.5, 1),
      '&:hover': {
        backgroundColor: '#e3f2fd',
      },
    },
    activeListItem: {
      backgroundColor: '#1976d2',
      color: '#ffffff',
      '&:hover': {
        backgroundColor: '#1565c0',
      },
      '& .MuiListItemIcon-root': {
        color: '#ffffff',
      },
      '& .MuiListItemText-primary': {
        color: '#ffffff',
        fontWeight: 600,
      },
    },
    listItemIcon: {
      minWidth: 40,
      color: '#666',
    },
    activeListItemIcon: {
      color: '#ffffff',
    },
    listItemText: {
      '& .MuiListItemText-primary': {
        fontSize: '0.875rem',
        fontWeight: 500,
      },
    },
    nestedListItem: {
      paddingLeft: theme.spacing(4),
    },
    expandIcon: {
      color: '#666',
    },
    activeExpandIcon: {
      color: '#ffffff',
    },
  };
  
  // 合并样式类
  const mergedClasses = { ...defaultClasses, ...propClasses };
  
  // 处理导航点击
  const handleNavigate = (path, item) => {
    if (onNavigate) {
      onNavigate(path, item);
    }
    
    // 移动端自动关闭抽屉
    if (isMobile && onClose) {
      onClose();
    }
  };
  
  // 处理展开/收起
  const handleToggleExpand = (itemId) => {
    if (onToggleExpand) {
      onToggleExpand(itemId);
    }
  };
  
  // 渲染菜单组
  const renderMenuGroup = (title, items) => {
    const filteredItems = filterMenuItems(items, enabledModules, permissions);
    
    if (filteredItems.length === 0) {
      return null;
    }
    
    // 如果是收缩状态且不是通用功能，则不显示标题
    const shouldShowTitle = !collapsed || title === 'menu.general';
    
    return (
      <div key={title}>
        {shouldShowTitle && (
          <Box className={classes.menuSection}>
            <Typography variant="overline" className={classes.menuSectionTitle}>
              {title === 'menu.general' ? '' : translate(title)}
            </Typography>
          </Box>
        )}
        <List role="menubar" aria-label="导航菜单">
          {filteredItems.map((item, index) => (
            <MenuItem
              key={item.id || index}
              item={item}
              level={0}
              parentKey={`${title}-${index}`}
              currentPath={currentPath}
              expandedItems={expandedItems}
              onToggleExpand={handleToggleExpand}
              onNavigate={handleNavigate}
              translate={translate}
              classes={classes}
              enabledModules={enabledModules}
              permissions={permissions}
              collapsed={collapsed}
            />
          ))}
        </List>
      </div>
    );
  };
  
  const drawerContent = (
    <div>
      <div className={classes.drawerHeader}>
        {!isMobile && (
          <Tooltip title={collapsed ? '展开侧边栏' : '收缩侧边栏'} placement="right">
            <IconButton
              className={classes.collapseButton}
              onClick={onToggleCollapse}
              size="small"
            >
              {collapsed ? <ChevronRight /> : <ChevronLeft />}
            </IconButton>
          </Tooltip>
        )}
      </div>
      
      {/* 常用功能菜单 */}
      {menuItems.length > 0 && renderMenuGroup('menu.general', menuItems)}
      
      {/* 管理员功能菜单 */}
      {isAdmin && adminMenuItems.length > 0 && (
        <div key="admin-section">
          <Divider />
          {renderMenuGroup('menu.management', adminMenuItems)}
        </div>
      )}
    </div>
  );
  
  return (
    <Drawer
      className={classes.drawer}
      variant={isMobile ? 'temporary' : variant}
      anchor={anchor}
      open={open}
      onClose={onClose}
      classes={{
        paper: classes.drawerPaper,
      }}
      ModalProps={{
        keepMounted: true, // Better open performance on mobile.
      }}
      role="navigation"
      aria-label="主导航菜单"
    >
      {drawerContent}
    </Drawer>
  );
};

export default SideNavigation;