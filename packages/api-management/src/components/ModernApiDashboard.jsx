/**
 * 现代化API管理仪表板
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
  Tooltip,
  Badge
} from '@material-ui/core';
import {
  ImportExport as ApiIcon,
  Add as AddIcon,
  MoreVert as MoreVertIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Visibility as ViewIcon,
  PlayArrow as TestIcon,
  GetApp as ExportIcon,
  CloudUpload as PublishIcon,
  Schedule as ScheduleIcon,
  TrendingUp as TrendingUpIcon,
  Code as CodeIcon,
  Security as SecurityIcon,
  Speed as SpeedIcon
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
  fetchApis,
  createApi,
  updateApi,
  deleteApi,
  publishApi,
  selectAllApis,
  selectApiLoading,
  selectApiError
} from '../slices/apiBackendSlice';

const useStyles = makeStyles((theme) => ({
  root: {
    backgroundColor: theme.palette.background.default,
  },
  apiCard: {
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 8px 25px rgba(0,0,0,0.12)',
    },
  },
  statusChip: {
    fontWeight: 600,
    textTransform: 'uppercase',
    fontSize: '0.75rem',
  },
  apiHeader: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: theme.spacing(1),
  },
  apiIcon: {
    marginRight: theme.spacing(1),
    color: theme.palette.primary.main,
  },
  apiStats: {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: theme.spacing(2),
    padding: theme.spacing(1),
    backgroundColor: theme.palette.grey[50],
    borderRadius: theme.shape.borderRadius,
  },
  quickAction: {
    margin: theme.spacing(0.5),
  },
}));

// API状态配置
const API_STATUS_CONFIG = {
  published: { label: '已发布', color: 'primary', bgColor: '#e8f5e8' },
  draft: { label: '草稿', color: 'default', bgColor: '#f5f5f5' },
  testing: { label: '测试中', color: 'secondary', bgColor: '#fff3e0' },
  deprecated: { label: '已废弃', color: 'error', bgColor: '#ffebee' },
  maintenance: { label: '维护中', color: 'warning', bgColor: '#fff8e1' }
};

// API类型配置
const API_TYPE_CONFIG = {
  rest: { label: 'REST API', icon: <ApiIcon />, color: '#1976d2' },
  graphql: { label: 'GraphQL', icon: <CodeIcon />, color: '#e91e63' },
  websocket: { label: 'WebSocket', icon: <SpeedIcon />, color: '#ff9800' },
  webhook: { label: 'Webhook', icon: <SecurityIcon />, color: '#4caf50' }
};

const ModernApiDashboard = () => {
  const classes = useStyles();
  const dispatch = useDispatch();
  
  // Redux状态
  const apis = useSelector(selectAllApis);
  const loading = useSelector(selectApiLoading);
  const error = useSelector(selectApiError);
  
  // 本地状态
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [sortBy, setSortBy] = useState('updated_at');
  const [viewMode, setViewMode] = useState('grid'); // grid | table
  const [selectedApis, setSelectedApis] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedApi, setSelectedApi] = useState(null);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  
  // 统计数据
  const [stats, setStats] = useState({
    total: 0,
    published: 0,
    draft: 0,
    totalCalls: 0
  });
  
  useEffect(() => {
    dispatch(fetchApis());
  }, [dispatch]);
  
  useEffect(() => {
    if (apis.length > 0) {
      const published = apis.filter(api => api.status === 'published').length;
      const draft = apis.filter(api => api.status === 'draft').length;
      const totalCalls = apis.reduce((sum, api) => sum + (api.calls || 0), 0);
      
      setStats({
        total: apis.length,
        published,
        draft,
        totalCalls
      });
    }
  }, [apis]);
  
  // 过滤和搜索逻辑
  const filteredApis = apis.filter(api => {
    const matchesSearch = api.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         api.description?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || api.status === statusFilter;
    const matchesType = typeFilter === 'all' || api.type === typeFilter;
    
    return matchesSearch && matchesStatus && matchesType;
  });
  
  // 排序逻辑
  const sortedApis = [...filteredApis].sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.name.localeCompare(b.name);
      case 'created_at':
        return new Date(b.created_at) - new Date(a.created_at);
      case 'updated_at':
        return new Date(b.updated_at) - new Date(a.updated_at);
      case 'calls':
        return (b.calls || 0) - (a.calls || 0);
      default:
        return 0;
    }
  });
  
  // 统计数据配置
  const statsData = [
    {
      label: 'API总数',
      value: stats.total,
      icon: <ApiIcon style={{ fontSize: 40, color: '#1976d2' }} />,
      trend: 0
    },
    {
      label: '已发布',
      value: stats.published,
      icon: <PublishIcon style={{ fontSize: 40, color: '#4caf50' }} />,
      trend: 0
    },
    {
      label: '草稿',
      value: stats.draft,
      icon: <EditIcon style={{ fontSize: 40, color: '#ff9800' }} />,
      trend: 0
    },
    {
      label: '总调用次数',
      value: stats.totalCalls.toLocaleString(),
      icon: <TrendingUpIcon style={{ fontSize: 40, color: '#9c27b0' }} />,
      trend: 15
    }
  ];
  
  // 处理API操作
  const handleApiAction = (action, api) => {
    switch (action) {
      case 'edit':
        console.log('编辑API:', api);
        break;
      case 'delete':
        if (window.confirm(`确定要删除API "${api.name}" 吗？`)) {
          dispatch(deleteApi(api.id));
        }
        break;
      case 'publish':
        dispatch(publishApi(api.id));
        break;
      case 'test':
        console.log('测试API:', api);
        break;
      case 'view':
        console.log('查看API详情:', api);
        break;
      default:
        break;
    }
    setAnchorEl(null);
  };
  
  // 批量操作
  const handleBatchAction = (action) => {
    console.log('批量操作:', action, selectedApis);
    setSelectedApis([]);
  };
  
  // 创建新API
  const handleCreateApi = (apiData) => {
    dispatch(createApi(apiData));
    setCreateDialogOpen(false);
  };
  
  // 渲染API卡片
  const renderApiCard = (api) => {
    const statusConfig = API_STATUS_CONFIG[api.status] || API_STATUS_CONFIG.draft;
    const typeConfig = API_TYPE_CONFIG[api.type] || API_TYPE_CONFIG.rest;
    
    return (
      <ResponsiveCard key={api.id} className={classes.apiCard}>
        <CardContent>
          <Box className={classes.apiHeader}>
            <Box className={classes.apiIcon}>
              {typeConfig.icon}
            </Box>
            <Box flex={1}>
              <Typography variant="h6" style={{ fontWeight: 600 }}>
                {api.name}
              </Typography>
              <Typography variant="caption" color="textSecondary">
                {typeConfig.label}
              </Typography>
            </Box>
            <IconButton
              size="small"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedApi(api);
                setAnchorEl(e.currentTarget);
              }}
            >
              <MoreVertIcon />
            </IconButton>
          </Box>
          
          <Typography variant="body2" color="textSecondary" paragraph>
            {api.description || '暂无描述'}
          </Typography>
          
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
            <ModernStatusChip
              status={api.status === 'published' ? 'active' : 'pending'}
              label={statusConfig.label}
            />
            <Typography variant="caption" color="textSecondary">
              v{api.version || '1.0.0'}
            </Typography>
          </Box>
          
          <Box className={classes.apiStats}>
            <Box textAlign="center">
              <Typography variant="h6" style={{ fontWeight: 600 }}>
                {(api.calls || 0).toLocaleString()}
              </Typography>
              <Typography variant="caption" color="textSecondary">
                调用次数
              </Typography>
            </Box>
            <Box textAlign="center">
              <Typography variant="h6" style={{ fontWeight: 600 }}>
                {api.endpoints || 0}
              </Typography>
              <Typography variant="caption" color="textSecondary">
                端点数
              </Typography>
            </Box>
            <Box textAlign="center">
              <Typography variant="h6" style={{ fontWeight: 600, color: api.status === 'published' ? '#4caf50' : '#ff9800' }}>
                {api.status === 'published' ? '正常' : '待发布'}
              </Typography>
              <Typography variant="caption" color="textSecondary">
                状态
              </Typography>
            </Box>
          </Box>
          
          <Box mt={2} display="flex" gap={1}>
            <Button
              size="small"
              variant="outlined"
              startIcon={<ViewIcon />}
              onClick={() => handleApiAction('view', api)}
              className={classes.quickAction}
            >
              查看
            </Button>
            <Button
              size="small"
              variant="outlined"
              startIcon={<TestIcon />}
              onClick={() => handleApiAction('test', api)}
              className={classes.quickAction}
            >
              测试
            </Button>
            {api.status === 'draft' && (
              <Button
                size="small"
                variant="contained"
                color="primary"
                startIcon={<PublishIcon />}
                onClick={() => handleApiAction('publish', api)}
                className={classes.quickAction}
              >
                发布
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
        ...Object.entries(API_STATUS_CONFIG).map(([key, config]) => ({
          value: key,
          label: config.label
        }))
      ]
    },
    type: {
      label: '类型',
      options: [
        { value: 'all', label: '全部' },
        ...Object.entries(API_TYPE_CONFIG).map(([key, config]) => ({
          value: key,
          label: config.label
        }))
      ]
    },
    sort: {
      label: '排序',
      options: [
        { value: 'updated_at', label: '最近更新' },
        { value: 'created_at', label: '创建时间' },
        { value: 'name', label: '名称' },
        { value: 'calls', label: '调用次数' }
      ]
    }
  };
  
  return (
    <ResponsiveManagementLayout
      title="API管理"
      currentPath="/api-dashboard"
      showFab={true}
      fabAction={() => setCreateDialogOpen(true)}
    >
      <Box className={classes.root}>
        {/* 页面头部 */}
        <ModernPageHeader
          title="API管理仪表板"
          subtitle="管理和监控您的API服务"
          actions={[
            {
              label: '创建API',
              icon: <AddIcon />,
              onClick: () => setCreateDialogOpen(true),
              variant: 'contained',
              color: 'primary'
            },
            {
              label: '导出数据',
              icon: <ExportIcon />,
              onClick: () => console.log('导出数据')
            }
          ]}
        />
        
        {/* 统计面板 */}
        <ResponsiveStatsPanel stats={statsData} />
        
        {/* 搜索和过滤 */}
        <Box mt={4} mb={3}>
          <ModernTableToolbar
            title={`API列表 (${sortedApis.length})`}
            searchValue={searchQuery}
            onSearchChange={(e) => setSearchQuery(e.target.value)}
            onAdd={() => setCreateDialogOpen(true)}
            onRefresh={() => dispatch(fetchApis())}
            selectedCount={selectedApis.length}
            onBatchDelete={() => handleBatchAction('delete')}
            onBatchPublish={() => handleBatchAction('publish')}
          />
          
          <ModernFilterPanel
            filters={{
              status: { value: statusFilter, onChange: setStatusFilter },
              type: { value: typeFilter, onChange: setTypeFilter },
              sort: { value: sortBy, onChange: setSortBy }
            }}
            config={filterConfig}
          />
        </Box>
        
        {/* API列表 */}
        {loading ? (
          <Box display="flex" justifyContent="center" p={4}>
            <Typography>加载中...</Typography>
          </Box>
        ) : sortedApis.length === 0 ? (
          <ModernEmptyState
            icon={ApiIcon}
            title="暂无API"
            description={searchQuery ? '没有找到匹配的API' : '开始创建您的第一个API'}
            action={() => setCreateDialogOpen(true)}
            actionLabel="创建API"
          />
        ) : (
          <ResponsiveDataDisplay
            data={sortedApis}
            loading={loading}
            renderCard={renderApiCard}
          />
        )}
        
        {/* 操作菜单 */}
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => setAnchorEl(null)}
        >
          <MenuItem onClick={() => handleApiAction('view', selectedApi)}>
            <ViewIcon style={{ marginRight: 8 }} />
            查看详情
          </MenuItem>
          <MenuItem onClick={() => handleApiAction('edit', selectedApi)}>
            <EditIcon style={{ marginRight: 8 }} />
            编辑
          </MenuItem>
          <MenuItem onClick={() => handleApiAction('test', selectedApi)}>
            <TestIcon style={{ marginRight: 8 }} />
            测试
          </MenuItem>
          {selectedApi?.status === 'draft' && (
            <MenuItem onClick={() => handleApiAction('publish', selectedApi)}>
              <PublishIcon style={{ marginRight: 8 }} />
              发布
            </MenuItem>
          )}
          <MenuItem 
            onClick={() => handleApiAction('delete', selectedApi)}
            style={{ color: '#f44336' }}
          >
            <DeleteIcon style={{ marginRight: 8 }} />
            删除
          </MenuItem>
        </Menu>
        
        {/* 创建API对话框 */}
        <Dialog
          open={createDialogOpen}
          onClose={() => setCreateDialogOpen(false)}
          maxWidth="md"
          fullWidth
        >
          <DialogTitle>创建新API</DialogTitle>
          <DialogContent>
            <Box display="flex" flexDirection="column" gap={2} mt={1}>
              <TextField
                label="API名称"
                fullWidth
                variant="outlined"
              />
              <TextField
                label="描述"
                fullWidth
                multiline
                rows={3}
                variant="outlined"
              />
              <FormControl variant="outlined" fullWidth>
                <InputLabel>API类型</InputLabel>
                <Select label="API类型">
                  {Object.entries(API_TYPE_CONFIG).map(([key, config]) => (
                    <MenuItem key={key} value={key}>
                      {config.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Box>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setCreateDialogOpen(false)}>
              取消
            </Button>
            <Button 
              variant="contained" 
              color="primary"
              onClick={() => handleCreateApi({})}
            >
              创建
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </ResponsiveManagementLayout>
  );
};

export default ModernApiDashboard;