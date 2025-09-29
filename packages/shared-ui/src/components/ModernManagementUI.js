/**
 * 现代化管理UI组件库
 * 统一的设计语言和交互元素
 */

import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  IconButton,
  Chip,
  Avatar,
  TextField,
  InputAdornment,
  Menu,
  MenuItem,
  Tooltip,
  Fade,
  Snackbar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Collapse,
  Breadcrumbs,
  Link,
  Grid,
  Paper,
  Divider,
  Switch,
  FormControlLabel
} from '@material-ui/core';
import { Alert, Skeleton } from '@material-ui/lab';
import FilterPanel from '../FilterPanel.js';
import {
  Search as SearchIcon,
  MoreVert as MoreVertIcon,
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Visibility as ViewIcon,
  ExpandLess,
  ExpandMore,
  Home as HomeIcon,
  Refresh as RefreshIcon,
  FilterList as FilterIcon,
  GetApp as ExportIcon,
  CloudUpload as UploadIcon,
  Settings as SettingsIcon
} from '@material-ui/icons';
import { makeStyles, alpha } from '@material-ui/core/styles';

// 现代化主题样式
const useModernStyles = makeStyles((theme) => ({
  // 卡片样式
  modernCard: {
    borderRadius: 16,
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
    border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    '&:hover': {
      transform: 'translateY(-4px)',
      boxShadow: '0 8px 30px rgba(0, 0, 0, 0.12)',
    },
  },
  
  // 统计卡片
  statsCard: {
    background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
    color: theme.palette.primary.contrastText,
    borderRadius: 20,
    padding: theme.spacing(3),
    position: 'relative',
    overflow: 'hidden',
    '&::before': {
      content: '""',
      position: 'absolute',
      top: 0,
      right: 0,
      width: '100px',
      height: '100px',
      background: alpha(theme.palette.common.white, 0.1),
      borderRadius: '50%',
      transform: 'translate(30px, -30px)',
    },
  },
  
  // 现代化按钮
  modernButton: {
    borderRadius: 12,
    textTransform: 'none',
    fontWeight: 600,
    padding: theme.spacing(1.5, 3),
    boxShadow: 'none',
    '&:hover': {
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
    },
  },
  
  // 搜索框
  modernSearch: {
    '& .MuiOutlinedInput-root': {
      borderRadius: 25,
      backgroundColor: alpha(theme.palette.background.paper, 0.8),
      '&:hover': {
        backgroundColor: theme.palette.background.paper,
      },
      '&.Mui-focused': {
        backgroundColor: theme.palette.background.paper,
        boxShadow: `0 0 0 2px ${alpha(theme.palette.primary.main, 0.2)}`,
      },
    },
  },
  
  // 现代化表格
  modernTable: {
    '& .MuiTableHead-root': {
      backgroundColor: alpha(theme.palette.primary.main, 0.05),
    },
    '& .MuiTableCell-head': {
      fontWeight: 600,
      color: theme.palette.primary.main,
      borderBottom: `2px solid ${alpha(theme.palette.primary.main, 0.1)}`,
    },
    '& .MuiTableRow-root': {
      '&:hover': {
        backgroundColor: alpha(theme.palette.primary.main, 0.02),
      },
    },
  },
  
  // 侧边栏
  modernSidebar: {
    '& .MuiDrawer-paper': {
      borderRight: 'none',
      boxShadow: '4px 0 20px rgba(0, 0, 0, 0.08)',
      backgroundColor: theme.palette.background.paper,
    },
  },
  
  // 导航项
  navItem: {
    borderRadius: 12,
    margin: theme.spacing(0.5, 1),
    '&.Mui-selected': {
      backgroundColor: alpha(theme.palette.primary.main, 0.1),
      color: theme.palette.primary.main,
      '& .MuiListItemIcon-root': {
        color: theme.palette.primary.main,
      },
    },
    '&:hover': {
      backgroundColor: alpha(theme.palette.primary.main, 0.05),
    },
  },
  
  // 状态芯片
  statusChip: {
    borderRadius: 20,
    fontWeight: 500,
    '&.active': {
      backgroundColor: alpha(theme.palette.success.main, 0.1),
      color: theme.palette.success.main,
    },
    '&.inactive': {
      backgroundColor: alpha(theme.palette.error.main, 0.1),
      color: theme.palette.error.main,
    },
    '&.pending': {
      backgroundColor: alpha(theme.palette.warning.main, 0.1),
      color: theme.palette.warning.main,
    },
  },
  
  // 页面头部
  pageHeader: {
    padding: theme.spacing(3, 0),
    borderBottom: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
    marginBottom: theme.spacing(3),
  },
  
  // 工具栏
  toolbar: {
    backgroundColor: theme.palette.background.paper,
    borderRadius: 12,
    padding: theme.spacing(2),
    marginBottom: theme.spacing(3),
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
  },
}));

// 现代化统计卡片组件
export const ModernStatsCard = ({ title, value, icon: Icon, trend, color = 'primary' }) => {
  const classes = useModernStyles();
  
  return (
    <Card className={classes.modernCard}>
      <CardContent className={classes.statsCard}>
        <Box display="flex" justifyContent="space-between" alignItems="flex-start">
          <Box>
            <Typography variant="h3" component="div" style={{ fontWeight: 700, marginBottom: 8 }}>
              {value}
            </Typography>
            <Typography variant="body2" style={{ opacity: 0.9 }}>
              {title}
            </Typography>
            {trend && (
              <Typography variant="caption" style={{ opacity: 0.8, marginTop: 4 }}>
                {trend}
              </Typography>
            )}
          </Box>
          {Icon && (
            <Icon style={{ fontSize: 40, opacity: 0.8 }} />
          )}
        </Box>
      </CardContent>
    </Card>
  );
};

// 现代化搜索框组件
export const ModernSearchField = ({ placeholder, value, onChange, onSearch, ...props }) => {
  const classes = useModernStyles();
  
  return (
    <TextField
      className={classes.modernSearch}
      variant="outlined"
      placeholder={placeholder || "搜索..."}
      value={value}
      onChange={onChange}
      fullWidth
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon color="action" />
          </InputAdornment>
        ),
      }}
      {...props}
    />
  );
};

// 现代化操作按钮组
export const ModernActionButtons = ({ actions, size = 'medium' }) => {
  const classes = useModernStyles();
  
  return (
    <Box display="flex" gap={1}>
      {actions.map((action, index) => (
        <Tooltip key={index} title={action.tooltip || action.label}>
          <Button
            className={classes.modernButton}
            variant={action.variant || 'outlined'}
            color={action.color || 'primary'}
            size={size}
            startIcon={action.icon}
            onClick={action.onClick}
            disabled={action.disabled}
          >
            {action.label}
          </Button>
        </Tooltip>
      ))}
    </Box>
  );
};

// 现代化状态芯片
export const ModernStatusChip = ({ status, label, ...props }) => {
  const classes = useModernStyles();
  
  return (
    <Chip
      className={`${classes.statusChip} ${status}`}
      label={label}
      size="small"
      {...props}
    />
  );
};

// 现代化数据表格工具栏
export const ModernTableToolbar = ({ 
  title, 
  searchValue, 
  onSearchChange, 
  onAdd, 
  onRefresh, 
  onExport,
  filters,
  actions 
}) => {
  const classes = useModernStyles();
  const [anchorEl, setAnchorEl] = useState(null);
  
  return (
    <Paper className={classes.toolbar}>
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Typography variant="h6" component="div" style={{ fontWeight: 600 }}>
          {title}
        </Typography>
        
        <Box display="flex" alignItems="center" gap={2}>
          <ModernSearchField
            placeholder="搜索..."
            value={searchValue}
            onChange={onSearchChange}
            style={{ minWidth: 300 }}
          />
          
          {filters && (
            <IconButton onClick={(e) => setAnchorEl(e.currentTarget)}>
              <FilterIcon />
            </IconButton>
          )}
          
          <Box display="flex" gap={1}>
            {onRefresh && (
              <Tooltip title="刷新">
                <IconButton onClick={onRefresh}>
                  <RefreshIcon />
                </IconButton>
              </Tooltip>
            )}
            
            {onExport && (
              <Tooltip title="导出">
                <IconButton onClick={onExport}>
                  <ExportIcon />
                </IconButton>
              </Tooltip>
            )}
            
            {onAdd && (
              <Button
                className={classes.modernButton}
                variant="contained"
                color="primary"
                startIcon={<AddIcon />}
                onClick={onAdd}
              >
                添加
              </Button>
            )}
          </Box>
        </Box>
      </Box>
      
      {filters && (
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => setAnchorEl(null)}
        >
          {filters.map((filter, index) => (
            <MenuItem key={index} onClick={filter.onClick}>
              {filter.label}
            </MenuItem>
          ))}
        </Menu>
      )}
    </Paper>
  );
};

// 现代化页面头部
export const ModernPageHeader = ({ title, subtitle, breadcrumbs, actions }) => {
  const classes = useModernStyles();
  
  return (
    <Box className={classes.pageHeader}>
      {breadcrumbs && (
        <Breadcrumbs style={{ marginBottom: 16 }}>
          {breadcrumbs.map((crumb, index) => (
            <Link key={index} color="inherit" href={crumb.href}>
              {crumb.label}
            </Link>
          ))}
        </Breadcrumbs>
      )}
      
      <Box display="flex" justifyContent="space-between" alignItems="flex-start">
        <Box>
          <Typography variant="h4" component="h1" style={{ fontWeight: 700, marginBottom: 8 }}>
            {title}
          </Typography>
          {subtitle && (
            <Typography variant="body1" color="textSecondary">
              {subtitle}
            </Typography>
          )}
        </Box>
        
        {actions && (
          <Box>
            <ModernActionButtons actions={actions} />
          </Box>
        )}
      </Box>
    </Box>
  );
};

// 现代化侧边栏导航
export const ModernSidebar = ({ 
  open, 
  onClose, 
  navigation, 
  currentPath,
  variant = 'permanent'
}) => {
  const classes = useModernStyles();
  const [expandedItems, setExpandedItems] = useState({});
  
  const handleExpand = (itemId) => {
    setExpandedItems(prev => ({
      ...prev,
      [itemId]: !prev[itemId]
    }));
  };
  
  const renderNavItem = (item, level = 0) => {
    const isSelected = currentPath === item.path;
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedItems[item.id];
    
    return (
      <React.Fragment key={item.id}>
        <ListItem
          button
          className={classes.navItem}
          selected={isSelected}
          onClick={() => {
            if (hasChildren) {
              handleExpand(item.id);
            } else if (item.onClick) {
              item.onClick();
            }
          }}
          style={{ paddingLeft: 16 + level * 16 }}
        >
          <ListItemIcon>
            {item.icon}
          </ListItemIcon>
          <ListItemText 
            primary={item.label}
            secondary={level === 0 ? item.description : null}
          />
          {hasChildren && (
            isExpanded ? <ExpandLess /> : <ExpandMore />
          )}
        </ListItem>
        
        {hasChildren && (
          <Collapse in={isExpanded} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              {item.children.map(child => renderNavItem(child, level + 1))}
            </List>
          </Collapse>
        )}
      </React.Fragment>
    );
  };
  
  return (
    <Drawer
      className={classes.modernSidebar}
      variant={variant}
      open={open}
      onClose={onClose}
    >
      <List>
        {navigation.map(item => renderNavItem(item))}
      </List>
    </Drawer>
  );
};

// 现代化加载骨架
export const ModernSkeleton = ({ type = 'card', count = 1 }) => {
  const skeletons = Array.from({ length: count }, (_, index) => {
    switch (type) {
      case 'table':
        return (
          <Box key={index} mb={1}>
            <Skeleton variant="rect" height={60} />
          </Box>
        );
      case 'card':
        return (
          <Card key={index} style={{ marginBottom: 16 }}>
            <CardContent>
              <Skeleton variant="text" height={30} width="60%" />
              <Skeleton variant="text" height={20} width="80%" />
              <Skeleton variant="text" height={20} width="40%" />
            </CardContent>
          </Card>
        );
      default:
        return <Skeleton key={index} variant="rect" height={200} />;
    }
  });
  
  return <>{skeletons}</>;
};

// 现代化空状态组件
export const ModernEmptyState = ({ 
  icon: Icon, 
  title, 
  description, 
  action,
  actionLabel = "开始操作"
}) => {
  return (
    <Box 
      display="flex" 
      flexDirection="column" 
      alignItems="center" 
      justifyContent="center"
      py={8}
      textAlign="center"
    >
      {Icon && (
        <Icon style={{ fontSize: 80, color: '#ccc', marginBottom: 16 }} />
      )}
      <Typography variant="h6" gutterBottom>
        {title}
      </Typography>
      <Typography variant="body2" color="textSecondary" paragraph>
        {description}
      </Typography>
      {action && (
        <Button
          variant="contained"
          color="primary"
          onClick={action}
          style={{ borderRadius: 12 }}
        >
          {actionLabel}
        </Button>
      )}
    </Box>
  );
};

// 导出ModernFilterPanel作为FilterPanel的别名
export const ModernFilterPanel = FilterPanel;

export default {
  ModernStatsCard,
  ModernSearchField,
  ModernActionButtons,
  ModernStatusChip,
  ModernTableToolbar,
  ModernPageHeader,
  ModernSidebar,
  ModernSkeleton,
  ModernEmptyState,
  ModernFilterPanel
};