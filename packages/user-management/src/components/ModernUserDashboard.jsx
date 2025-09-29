/**
 * 现代化用户管理仪表板
 * 应用新的设计系统和响应式布局
 */

import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Chip,
  IconButton,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  Switch,
  FormControlLabel,
  Avatar,
  Badge,
  Tooltip
} from '@material-ui/core';
import {
  People as PeopleIcon,
  Person as PersonIcon,
  Add as AddIcon,
  MoreVert as MoreVertIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Visibility as ViewIcon,
  Block as BlockIcon,
  CheckCircle as ActivateIcon,
  Security as SecurityIcon,
  Group as GroupIcon,
  SupervisorAccount as AdminIcon,
  PersonAdd as PersonAddIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  Schedule as ScheduleIcon
} from '@material-ui/icons';
import { makeStyles } from '@material-ui/core/styles';

// 导入新的组件
import {
  ResponsiveManagementLayout,
  ResponsiveGrid,
  ResponsiveCard,
  ResponsiveDataDisplay,
  ResponsiveStatsPanel
} from '@api-build-example/shared-ui/components/ResponsiveManagementLayout';
import {
  ModernStatsCard,
  ModernSearchField,
  ModernActionButtons,
  ModernStatusChip,
  ModernTableToolbar,
  ModernPageHeader,
  ModernEmptyState,
  ModernFilterPanel
} from '@api-build-example/shared-ui/components/ModernManagementUI';

// Redux相关
import {
  fetchUsers,
  createUser,
  updateUser,
  deleteUser,
  activateUser,
  deactivateUser,
  selectAllUsers,
  selectUserLoading,
  selectUserError
} from '../slices/userBackendSlice';

const useStyles = makeStyles((theme) => ({
  root: {
    backgroundColor: theme.palette.background.default,
  },
  userCard: {
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 8px 25px rgba(0,0,0,0.12)',
    },
  },
  userHeader: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: theme.spacing(2),
  },
  userAvatar: {
    width: 56,
    height: 56,
    marginRight: theme.spacing(2),
    backgroundColor: theme.palette.primary.main,
    fontSize: '1.5rem',
    fontWeight: 600,
  },
  userInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(1),
    marginTop: theme.spacing(2),
    padding: theme.spacing(1.5),
    backgroundColor: theme.palette.grey[50],
    borderRadius: theme.shape.borderRadius,
  },
  roleChip: {
    fontSize: '0.75rem',
    height: 24,
    fontWeight: 600,
  },
  contactInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
    color: theme.palette.text.secondary,
  },
  statusIndicator: {
    width: 12,
    height: 12,
    borderRadius: '50%',
    marginRight: theme.spacing(1),
  },
}));

// 用户状态配置
const USER_STATUS_CONFIG = {
  active: { label: '活跃', color: 'primary', bgColor: '#e8f5e8', dotColor: '#4caf50' },
  inactive: { label: '非活跃', color: 'default', bgColor: '#f5f5f5', dotColor: '#9e9e9e' },
  suspended: { label: '已暂停', color: 'error', bgColor: '#ffebee', dotColor: '#f44336' },
  pending: { label: '待激活', color: 'warning', bgColor: '#fff8e1', dotColor: '#ff9800' }
};

// 用户角色配置
const USER_ROLE_CONFIG = {
  admin: { label: '管理员', icon: <AdminIcon />, color: '#f44336' },
  developer: { label: '开发者', icon: <PersonIcon />, color: '#2196f3' },
  analyst: { label: '分析师', icon: <GroupIcon />, color: '#4caf50' },
  viewer: { label: '查看者', icon: <ViewIcon />, color: '#ff9800' },
  guest: { label: '访客', icon: <PersonIcon />, color: '#9e9e9e' }
};

const ModernUserDashboard = () => {
  const classes = useStyles();
  const dispatch = useDispatch();
  
  // Redux状态
  const users = useSelector(selectAllUsers);
  const loading = useSelector(selectUserLoading);
  const error = useSelector(selectUserError);
  
  // 本地状态
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [roleFilter, setRoleFilter] = useState('all');
  const [sortBy, setSortBy] = useState('created_at');
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  
  // 统计数据
  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    admins: 0,
    newThisMonth: 0
  });
  
  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);
  
  useEffect(() => {
    if (users.length > 0) {
      const active = users.filter(user => user.status === 'active').length;
      const admins = users.filter(user => user.role === 'admin').length;
      
      // 计算本月新增用户（模拟数据）
      const currentMonth = new Date().getMonth();
      const newThisMonth = users.filter(user => {
        const userMonth = new Date(user.created_at || Date.now()).getMonth();
        return userMonth === currentMonth;
      }).length;
      
      setStats({
        total: users.length,
        active,
        admins,
        newThisMonth
      });
    }
  }, [users]);
  
  // 过滤和搜索逻辑
  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         user.email?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    
    return matchesSearch && matchesStatus && matchesRole;
  });
  
  // 排序逻辑
  const sortedUsers = [...filteredUsers].sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return (a.name || '').localeCompare(b.name || '');
      case 'email':
        return (a.email || '').localeCompare(b.email || '');
      case 'created_at':
        return new Date(b.created_at || 0) - new Date(a.created_at || 0);
      case 'last_login':
        return new Date(b.last_login || 0) - new Date(a.last_login || 0);
      case 'role':
        return (a.role || '').localeCompare(b.role || '');
      default:
        return 0;
    }
  });
  
  // 统计数据配置
  const statsData = [
    {
      label: '用户总数',
      value: stats.total,
      icon: <PeopleIcon style={{ fontSize: 40, color: '#1976d2' }} />,
      trend: 0
    },
    {
      label: '活跃用户',
      value: stats.active,
      icon: <ActivateIcon style={{ fontSize: 40, color: '#4caf50' }} />,
      trend: 5
    },
    {
      label: '管理员',
      value: stats.admins,
      icon: <AdminIcon style={{ fontSize: 40, color: '#f44336' }} />,
      trend: 0
    },
    {
      label: '本月新增',
      value: stats.newThisMonth,
      icon: <PersonAddIcon style={{ fontSize: 40, color: '#9c27b0' }} />,
      trend: 12
    }
  ];
  
  // 处理用户操作
  const handleUserAction = (action, user) => {
    switch (action) {
      case 'edit':
        console.log('编辑用户:', user);
        break;
      case 'delete':
        if (window.confirm(`确定要删除用户 "${user.name}" 吗？`)) {
          dispatch(deleteUser(user.id));
        }
        break;
      case 'activate':
        dispatch(activateUser(user.id));
        break;
      case 'deactivate':
        dispatch(deactivateUser(user.id));
        break;
      case 'view':
        console.log('查看用户详情:', user);
        break;
      default:
        break;
    }
    setAnchorEl(null);
  };
  
  // 批量操作
  const handleBatchAction = (action) => {
    console.log('批量操作:', action, selectedUsers);
    setSelectedUsers([]);
  };
  
  // 创建新用户
  const handleCreateUser = (userData) => {
    dispatch(createUser(userData));
    setCreateDialogOpen(false);
  };
  
  // 格式化最后登录时间
  const formatLastLogin = (lastLogin) => {
    if (!lastLogin) return '从未登录';
    const date = new Date(lastLogin);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return '昨天';
    if (diffDays < 7) return `${diffDays}天前`;
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)}周前`;
    return date.toLocaleDateString();
  };
  
  // 渲染用户卡片
  const renderUserCard = (user) => {
    const statusConfig = USER_STATUS_CONFIG[user.status] || USER_STATUS_CONFIG.active;
    const roleConfig = USER_ROLE_CONFIG[user.role] || USER_ROLE_CONFIG.viewer;
    
    return (
      <ResponsiveCard key={user.id} className={classes.userCard}>
        <CardContent>
          <Box className={classes.userHeader}>
            <Badge
              overlap="circular"
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              badgeContent={
                <Box
                  className={classes.statusIndicator}
                  style={{ backgroundColor: statusConfig.dotColor }}
                />
              }
            >
              <Avatar className={classes.userAvatar}>
                {user.avatar ? (
                  <img src={user.avatar} alt={user.name} style={{ width: '100%', height: '100%' }} />
                ) : (
                  user.name?.charAt(0)?.toUpperCase() || 'U'
                )}
              </Avatar>
            </Badge>
            <Box flex={1}>
              <Typography variant="h6" style={{ fontWeight: 600 }}>
                {user.name || '未知用户'}
              </Typography>
              <Typography variant="body2" color="textSecondary">
                {user.email || '无邮箱'}
              </Typography>
            </Box>
            <IconButton
              size="small"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedUser(user);
                setAnchorEl(e.currentTarget);
              }}
            >
              <MoreVertIcon />
            </IconButton>
          </Box>
          
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
            <ModernStatusChip
              status={user.status === 'active' ? 'active' : 'pending'}
              label={statusConfig.label}
            />
            <Chip
              label={roleConfig.label}
              size="small"
              className={classes.roleChip}
              style={{ backgroundColor: roleConfig.color, color: 'white' }}
              icon={roleConfig.icon}
            />
          </Box>
          
          <Box className={classes.userInfo}>
            <Box className={classes.contactInfo}>
              <EmailIcon fontSize="small" />
              <Typography variant="caption">
                {user.email || '无邮箱'}
              </Typography>
            </Box>
            
            {user.phone && (
              <Box className={classes.contactInfo}>
                <PhoneIcon fontSize="small" />
                <Typography variant="caption">
                  {user.phone}
                </Typography>
              </Box>
            )}
            
            <Box className={classes.contactInfo}>
              <ScheduleIcon fontSize="small" />
              <Typography variant="caption">
                最后登录: {formatLastLogin(user.last_login)}
              </Typography>
            </Box>
            
            {user.location && (
              <Box className={classes.contactInfo}>
                <LocationIcon fontSize="small" />
                <Typography variant="caption">
                  {user.location}
                </Typography>
              </Box>
            )}
          </Box>
          
          <Box mt={2} display="flex" gap={1}>
            <Button
              size="small"
              variant="outlined"
              startIcon={<ViewIcon />}
              onClick={() => handleUserAction('view', user)}
            >
              查看
            </Button>
            <Button
              size="small"
              variant="outlined"
              startIcon={<EditIcon />}
              onClick={() => handleUserAction('edit', user)}
            >
              编辑
            </Button>
            {user.status === 'active' ? (
              <Button
                size="small"
                variant="outlined"
                startIcon={<BlockIcon />}
                onClick={() => handleUserAction('deactivate', user)}
                style={{ color: '#f44336', borderColor: '#f44336' }}
              >
                停用
              </Button>
            ) : (
              <Button
                size="small"
                variant="contained"
                color="primary"
                startIcon={<ActivateIcon />}
                onClick={() => handleUserAction('activate', user)}
              >
                激活
              </Button>
            )}
          </Box>
        </CardContent>
      </ResponsiveCard>
    );
  };
  
  // 过滤面板配置
  const filterConfig = {
    status: {
      label: '状态',
      options: [
        { value: 'all', label: '全部' },
        ...Object.entries(USER_STATUS_CONFIG).map(([key, config]) => ({
          value: key,
          label: config.label
        }))
      ]
    },
    role: {
      label: '角色',
      options: [
        { value: 'all', label: '全部' },
        ...Object.entries(USER_ROLE_CONFIG).map(([key, config]) => ({
          value: key,
          label: config.label
        }))
      ]
    },
    sort: {
      label: '排序',
      options: [
        { value: 'created_at', label: '创建时间' },
        { value: 'last_login', label: '最后登录' },
        { value: 'name', label: '姓名' },
        { value: 'email', label: '邮箱' },
        { value: 'role', label: '角色' }
      ]
    }
  };
  
  return (
    <ResponsiveManagementLayout
      title="用户管理"
      currentPath="/user-dashboard"
      showFab={true}
      fabAction={() => setCreateDialogOpen(true)}
    >
      <Box className={classes.root}>
        {/* 页面头部 */}
        <ModernPageHeader
          title="用户管理仪表板"
          subtitle="管理系统用户和权限设置"
          actions={[
            {
              label: '添加用户',
              icon: <PersonAddIcon />,
              onClick: () => setCreateDialogOpen(true),
              variant: 'contained',
              color: 'primary'
            },
            {
              label: '批量导入',
              icon: <AddIcon />,
              onClick: () => console.log('批量导入用户')
            }
          ]}
        />
        
        {/* 统计面板 */}
        <ResponsiveStatsPanel stats={statsData} />
        
        {/* 搜索和过滤 */}
        <Box mt={4} mb={3}>
          <ModernTableToolbar
            title={`用户列表 (${sortedUsers.length})`}
            searchValue={searchQuery}
            onSearchChange={(e) => setSearchQuery(e.target.value)}
            onAdd={() => setCreateDialogOpen(true)}
            onRefresh={() => dispatch(fetchUsers())}
            selectedCount={selectedUsers.length}
            onBatchDelete={() => handleBatchAction('delete')}
            onBatchActivate={() => handleBatchAction('activate')}
          />
          
          <ModernFilterPanel
            filters={{
              status: { value: statusFilter, onChange: setStatusFilter },
              role: { value: roleFilter, onChange: setRoleFilter },
              sort: { value: sortBy, onChange: setSortBy }
            }}
            config={filterConfig}
          />
        </Box>
        
        {/* 用户列表 */}
        {loading ? (
          <Box display="flex" justifyContent="center" p={4}>
            <Typography>加载中...</Typography>
          </Box>
        ) : sortedUsers.length === 0 ? (
          <ModernEmptyState
            icon={PeopleIcon}
            title="暂无用户"
            description={searchQuery ? '没有找到匹配的用户' : '开始添加您的第一个用户'}
            action={() => setCreateDialogOpen(true)}
            actionLabel="添加用户"
          />
        ) : (
          <ResponsiveDataDisplay
            data={sortedUsers}
            loading={loading}
            renderCard={renderUserCard}
          />
        )}
        
        {/* 操作菜单 */}
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => setAnchorEl(null)}
        >
          <MenuItem onClick={() => handleUserAction('view', selectedUser)}>
            <ViewIcon style={{ marginRight: 8 }} />
            查看详情
          </MenuItem>
          <MenuItem onClick={() => handleUserAction('edit', selectedUser)}>
            <EditIcon style={{ marginRight: 8 }} />
            编辑
          </MenuItem>
          {selectedUser?.status === 'active' ? (
            <MenuItem onClick={() => handleUserAction('deactivate', selectedUser)}>
              <BlockIcon style={{ marginRight: 8 }} />
              停用
            </MenuItem>
          ) : (
            <MenuItem onClick={() => handleUserAction('activate', selectedUser)}>
              <ActivateIcon style={{ marginRight: 8 }} />
              激活
            </MenuItem>
          )}
          <MenuItem 
            onClick={() => handleUserAction('delete', selectedUser)}
            style={{ color: '#f44336' }}
          >
            <DeleteIcon style={{ marginRight: 8 }} />
            删除
          </MenuItem>
        </Menu>
        
        {/* 创建用户对话框 */}
        <Dialog
          open={createDialogOpen}
          onClose={() => setCreateDialogOpen(false)}
          maxWidth="md"
          fullWidth
        >
          <DialogTitle>添加新用户</DialogTitle>
          <DialogContent>
            <Box display="flex" flexDirection="column" gap={2} mt={1}>
              <TextField
                label="用户姓名"
                fullWidth
                variant="outlined"
                required
              />
              <TextField
                label="邮箱地址"
                type="email"
                fullWidth
                variant="outlined"
                required
              />
              <TextField
                label="手机号码"
                fullWidth
                variant="outlined"
              />
              <FormControl variant="outlined" fullWidth>
                <InputLabel>用户角色</InputLabel>
                <Select label="用户角色">
                  {Object.entries(USER_ROLE_CONFIG).map(([key, config]) => (
                    <MenuItem key={key} value={key}>
                      {config.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <TextField
                label="初始密码"
                type="password"
                fullWidth
                variant="outlined"
                helperText="用户首次登录时需要修改密码"
              />
              <FormControlLabel
                control={<Switch defaultChecked />}
                label="立即激活用户"
              />
            </Box>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setCreateDialogOpen(false)}>
              取消
            </Button>
            <Button 
              variant="contained" 
              color="primary"
              onClick={() => handleCreateUser({})}
            >
              添加
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </ResponsiveManagementLayout>
  );
};

export default ModernUserDashboard;