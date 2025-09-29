/**
 * 现代化数据集管理仪表板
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
  LinearProgress,
  Tooltip,
  Avatar
} from '@material-ui/core';
import {
  Storage as StorageIcon,
  Add as AddIcon,
  MoreVert as MoreVertIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Visibility as ViewIcon,
  GetApp as DownloadIcon,
  CloudUpload as UploadIcon,
  Assessment as AnalyticsIcon,
  TableChart as TableIcon,
  Timeline as TimelineIcon,
  DataUsage as DataUsageIcon,
  Sync as SyncIcon,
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
  fetchDatasets,
  createDataset,
  updateDataset,
  deleteDataset,
  selectAllDatasets,
  selectDatasetLoading,
  selectDatasetError
} from '../slices/datasetBackendSlice';

const useStyles = makeStyles((theme) => ({
  root: {
    backgroundColor: theme.palette.background.default,
  },
  datasetCard: {
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 8px 25px rgba(0,0,0,0.12)',
    },
  },
  datasetHeader: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: theme.spacing(1),
  },
  datasetIcon: {
    marginRight: theme.spacing(1),
    color: theme.palette.primary.main,
  },
  sizeInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(2),
    marginTop: theme.spacing(2),
    padding: theme.spacing(1),
    backgroundColor: theme.palette.grey[50],
    borderRadius: theme.shape.borderRadius,
  },
  progressContainer: {
    marginTop: theme.spacing(1),
  },
  typeChip: {
    fontSize: '0.75rem',
    height: 24,
  },
}));

// 数据集状态配置
const DATASET_STATUS_CONFIG = {
  active: { label: '活跃', color: 'primary', bgColor: '#e8f5e8' },
  processing: { label: '处理中', color: 'secondary', bgColor: '#fff3e0' },
  error: { label: '错误', color: 'error', bgColor: '#ffebee' },
  archived: { label: '已归档', color: 'default', bgColor: '#f5f5f5' },
  syncing: { label: '同步中', color: 'info', bgColor: '#e3f2fd' }
};

// 数据集类型配置
const DATASET_TYPE_CONFIG = {
  csv: { label: 'CSV', icon: <TableIcon />, color: '#4caf50' },
  json: { label: 'JSON', icon: <DataUsageIcon />, color: '#2196f3' },
  database: { label: '数据库', icon: <StorageIcon />, color: '#ff9800' },
  api: { label: 'API', icon: <SyncIcon />, color: '#9c27b0' },
  stream: { label: '流数据', icon: <TimelineIcon />, color: '#f44336' }
};

const ModernDatasetDashboard = () => {
  const classes = useStyles();
  const dispatch = useDispatch();
  
  // Redux状态
  const datasets = useSelector(selectAllDatasets);
  const loading = useSelector(selectDatasetLoading);
  const error = useSelector(selectDatasetError);
  
  // 本地状态
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [sortBy, setSortBy] = useState('updated_at');
  const [selectedDatasets, setSelectedDatasets] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedDataset, setSelectedDataset] = useState(null);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  
  // 统计数据
  const [stats, setStats] = useState({
    total: 0,
    totalSize: 0,
    totalRecords: 0,
    activeCount: 0
  });
  
  useEffect(() => {
    dispatch(fetchDatasets());
  }, [dispatch]);
  
  useEffect(() => {
    if (datasets.length > 0) {
      const totalSize = datasets.reduce((sum, dataset) => {
        const size = parseFloat(dataset.size?.replace(/[^0-9.]/g, '') || 0);
        const unit = dataset.size?.toLowerCase();
        let multiplier = 1;
        if (unit?.includes('gb')) multiplier = 1024;
        else if (unit?.includes('tb')) multiplier = 1024 * 1024;
        return sum + (size * multiplier);
      }, 0);
      
      const totalRecords = datasets.reduce((sum, dataset) => sum + (dataset.records || 0), 0);
      const activeCount = datasets.filter(dataset => dataset.status === 'active').length;
      
      setStats({
        total: datasets.length,
        totalSize: totalSize > 1024 ? `${(totalSize / 1024).toFixed(1)}GB` : `${totalSize.toFixed(1)}MB`,
        totalRecords,
        activeCount
      });
    }
  }, [datasets]);
  
  // 过滤和搜索逻辑
  const filteredDatasets = datasets.filter(dataset => {
    const matchesSearch = dataset.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         dataset.description?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || dataset.status === statusFilter;
    const matchesType = typeFilter === 'all' || dataset.type === typeFilter;
    
    return matchesSearch && matchesStatus && matchesType;
  });
  
  // 排序逻辑
  const sortedDatasets = [...filteredDatasets].sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.name.localeCompare(b.name);
      case 'created_at':
        return new Date(b.created_at) - new Date(a.created_at);
      case 'updated_at':
        return new Date(b.updated_at) - new Date(a.updated_at);
      case 'size':
        const sizeA = parseFloat(a.size?.replace(/[^0-9.]/g, '') || 0);
        const sizeB = parseFloat(b.size?.replace(/[^0-9.]/g, '') || 0);
        return sizeB - sizeA;
      case 'records':
        return (b.records || 0) - (a.records || 0);
      default:
        return 0;
    }
  });
  
  // 统计数据配置
  const statsData = [
    {
      label: '数据集总数',
      value: stats.total,
      icon: <StorageIcon style={{ fontSize: 40, color: '#1976d2' }} />,
      trend: 0
    },
    {
      label: '总存储量',
      value: stats.totalSize,
      icon: <DataUsageIcon style={{ fontSize: 40, color: '#4caf50' }} />,
      trend: 0
    },
    {
      label: '总记录数',
      value: stats.totalRecords.toLocaleString(),
      icon: <TableIcon style={{ fontSize: 40, color: '#ff9800' }} />,
      trend: 0
    },
    {
      label: '活跃数据集',
      value: stats.activeCount,
      icon: <TimelineIcon style={{ fontSize: 40, color: '#9c27b0' }} />,
      trend: 8
    }
  ];
  
  // 处理数据集操作
  const handleDatasetAction = (action, dataset) => {
    switch (action) {
      case 'edit':
        console.log('编辑数据集:', dataset);
        break;
      case 'delete':
        if (window.confirm(`确定要删除数据集 "${dataset.name}" 吗？`)) {
          dispatch(deleteDataset(dataset.id));
        }
        break;
      case 'download':
        console.log('下载数据集:', dataset);
        break;
      case 'analyze':
        console.log('分析数据集:', dataset);
        break;
      case 'view':
        console.log('查看数据集详情:', dataset);
        break;
      default:
        break;
    }
    setAnchorEl(null);
  };
  
  // 批量操作
  const handleBatchAction = (action) => {
    console.log('批量操作:', action, selectedDatasets);
    setSelectedDatasets([]);
  };
  
  // 创建新数据集
  const handleCreateDataset = (datasetData) => {
    dispatch(createDataset(datasetData));
    setCreateDialogOpen(false);
  };
  
  // 格式化文件大小
  const formatSize = (size) => {
    if (!size) return '未知';
    return size;
  };
  
  // 格式化记录数
  const formatRecords = (records) => {
    if (!records) return 0;
    return records.toLocaleString();
  };
  
  // 渲染数据集卡片
  const renderDatasetCard = (dataset) => {
    const statusConfig = DATASET_STATUS_CONFIG[dataset.status] || DATASET_STATUS_CONFIG.active;
    const typeConfig = DATASET_TYPE_CONFIG[dataset.type] || DATASET_TYPE_CONFIG.csv;
    
    return (
      <ResponsiveCard key={dataset.id} className={classes.datasetCard}>
        <CardContent>
          <Box className={classes.datasetHeader}>
            <Box className={classes.datasetIcon}>
              {typeConfig.icon}
            </Box>
            <Box flex={1}>
              <Typography variant="h6" style={{ fontWeight: 600 }}>
                {dataset.name}
              </Typography>
              <Typography variant="caption" color="textSecondary">
                {typeConfig.label}
              </Typography>
            </Box>
            <IconButton
              size="small"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedDataset(dataset);
                setAnchorEl(e.currentTarget);
              }}
            >
              <MoreVertIcon />
            </IconButton>
          </Box>
          
          <Typography variant="body2" color="textSecondary" paragraph>
            {dataset.description || '暂无描述'}
          </Typography>
          
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
            <ModernStatusChip
              status={dataset.status === 'active' ? 'active' : 'pending'}
              label={statusConfig.label}
            />
            <Chip
              label={typeConfig.label}
              size="small"
              className={classes.typeChip}
              style={{ backgroundColor: typeConfig.color, color: 'white' }}
            />
          </Box>
          
          <Box className={classes.sizeInfo}>
            <Box textAlign="center" flex={1}>
              <Typography variant="h6" style={{ fontWeight: 600 }}>
                {formatSize(dataset.size)}
              </Typography>
              <Typography variant="caption" color="textSecondary">
                文件大小
              </Typography>
            </Box>
            <Box textAlign="center" flex={1}>
              <Typography variant="h6" style={{ fontWeight: 600 }}>
                {formatRecords(dataset.records)}
              </Typography>
              <Typography variant="caption" color="textSecondary">
                记录数
              </Typography>
            </Box>
            <Box textAlign="center" flex={1}>
              <Typography variant="h6" style={{ fontWeight: 600, color: statusConfig.color === 'primary' ? '#4caf50' : '#ff9800' }}>
                {dataset.status === 'active' ? '正常' : '处理中'}
              </Typography>
              <Typography variant="caption" color="textSecondary">
                状态
              </Typography>
            </Box>
          </Box>
          
          {dataset.status === 'processing' && (
            <Box className={classes.progressContainer}>
              <Typography variant="caption" color="textSecondary">
                处理进度: {dataset.progress || 0}%
              </Typography>
              <LinearProgress 
                variant="determinate" 
                value={dataset.progress || 0} 
                style={{ marginTop: 4 }}
              />
            </Box>
          )}
          
          <Box mt={2} display="flex" gap={1}>
            <Button
              size="small"
              variant="outlined"
              startIcon={<ViewIcon />}
              onClick={() => handleDatasetAction('view', dataset)}
            >
              查看
            </Button>
            <Button
              size="small"
              variant="outlined"
              startIcon={<AnalyticsIcon />}
              onClick={() => handleDatasetAction('analyze', dataset)}
            >
              分析
            </Button>
            <Button
              size="small"
              variant="outlined"
              startIcon={<DownloadIcon />}
              onClick={() => handleDatasetAction('download', dataset)}
            >
              下载
            </Button>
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
        ...Object.entries(DATASET_STATUS_CONFIG).map(([key, config]) => ({
          value: key,
          label: config.label
        }))
      ]
    },
    type: {
      label: '类型',
      options: [
        { value: 'all', label: '全部' },
        ...Object.entries(DATASET_TYPE_CONFIG).map(([key, config]) => ({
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
        { value: 'size', label: '文件大小' },
        { value: 'records', label: '记录数' }
      ]
    }
  };
  
  return (
    <ResponsiveManagementLayout
      title="数据集管理"
      currentPath="/dataset-dashboard"
      showFab={true}
      fabAction={() => setCreateDialogOpen(true)}
    >
      <Box className={classes.root}>
        {/* 页面头部 */}
        <ModernPageHeader
          title="数据集管理仪表板"
          subtitle="管理和分析您的数据集资源"
          actions={[
            {
              label: '上传数据集',
              icon: <UploadIcon />,
              onClick: () => setCreateDialogOpen(true),
              variant: 'contained',
              color: 'primary'
            },
            {
              label: '批量导入',
              icon: <AddIcon />,
              onClick: () => console.log('批量导入')
            }
          ]}
        />
        
        {/* 统计面板 */}
        <ResponsiveStatsPanel stats={statsData} />
        
        {/* 搜索和过滤 */}
        <Box mt={4} mb={3}>
          <ModernTableToolbar
            title={`数据集列表 (${sortedDatasets.length})`}
            searchValue={searchQuery}
            onSearchChange={(e) => setSearchQuery(e.target.value)}
            onAdd={() => setCreateDialogOpen(true)}
            onRefresh={() => dispatch(fetchDatasets())}
            selectedCount={selectedDatasets.length}
            onBatchDelete={() => handleBatchAction('delete')}
            onBatchArchive={() => handleBatchAction('archive')}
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
        
        {/* 数据集列表 */}
        {loading ? (
          <Box display="flex" justifyContent="center" p={4}>
            <Typography>加载中...</Typography>
          </Box>
        ) : sortedDatasets.length === 0 ? (
          <ModernEmptyState
            icon={StorageIcon}
            title="暂无数据集"
            description={searchQuery ? '没有找到匹配的数据集' : '开始上传您的第一个数据集'}
            action={() => setCreateDialogOpen(true)}
            actionLabel="上传数据集"
          />
        ) : (
          <ResponsiveDataDisplay
            data={sortedDatasets}
            loading={loading}
            renderCard={renderDatasetCard}
          />
        )}
        
        {/* 操作菜单 */}
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => setAnchorEl(null)}
        >
          <MenuItem onClick={() => handleDatasetAction('view', selectedDataset)}>
            <ViewIcon style={{ marginRight: 8 }} />
            查看详情
          </MenuItem>
          <MenuItem onClick={() => handleDatasetAction('edit', selectedDataset)}>
            <EditIcon style={{ marginRight: 8 }} />
            编辑
          </MenuItem>
          <MenuItem onClick={() => handleDatasetAction('analyze', selectedDataset)}>
            <AnalyticsIcon style={{ marginRight: 8 }} />
            数据分析
          </MenuItem>
          <MenuItem onClick={() => handleDatasetAction('download', selectedDataset)}>
            <DownloadIcon style={{ marginRight: 8 }} />
            下载
          </MenuItem>
          <MenuItem 
            onClick={() => handleDatasetAction('delete', selectedDataset)}
            style={{ color: '#f44336' }}
          >
            <DeleteIcon style={{ marginRight: 8 }} />
            删除
          </MenuItem>
        </Menu>
        
        {/* 创建数据集对话框 */}
        <Dialog
          open={createDialogOpen}
          onClose={() => setCreateDialogOpen(false)}
          maxWidth="md"
          fullWidth
        >
          <DialogTitle>上传新数据集</DialogTitle>
          <DialogContent>
            <Box display="flex" flexDirection="column" gap={2} mt={1}>
              <TextField
                label="数据集名称"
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
                <InputLabel>数据集类型</InputLabel>
                <Select label="数据集类型">
                  {Object.entries(DATASET_TYPE_CONFIG).map(([key, config]) => (
                    <MenuItem key={key} value={key}>
                      {config.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <Box
                border={2}
                borderColor="grey.300"
                borderStyle="dashed"
                borderRadius={1}
                p={4}
                textAlign="center"
                bgcolor="grey.50"
              >
                <UploadIcon style={{ fontSize: 48, color: '#ccc', marginBottom: 16 }} />
                <Typography variant="body1" gutterBottom>
                  拖拽文件到此处或点击选择文件
                </Typography>
                <Typography variant="caption" color="textSecondary">
                  支持 CSV, JSON, Excel 等格式
                </Typography>
              </Box>
            </Box>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setCreateDialogOpen(false)}>
              取消
            </Button>
            <Button 
              variant="contained" 
              color="primary"
              onClick={() => handleCreateDataset({})}
            >
              上传
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </ResponsiveManagementLayout>
  );
};

export default ModernDatasetDashboard;