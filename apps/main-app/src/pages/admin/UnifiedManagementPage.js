/**
 * 统一管理页面 - 合并版本
 * 结合现代化UI组件和完整的管理功能
 */

import React, { useState, useEffect } from 'react';
import UserManagementService from '../../services/UserManagementService';
import GroupManagementService from '../../services/GroupManagementService';
import ApiManagementService from '../../services/ApiManagementService';
import DatasetManagementService from '../../services/DatasetManagementService';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Chip,
  IconButton,
  Switch,
  FormControlLabel,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Avatar,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Tabs,
  Tab,
  Paper,
  Container,
  Divider,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem
} from '@material-ui/core';
import {
  Dashboard as DashboardIcon,
  People as PeopleIcon,
  Group as GroupIcon,
  Security as SecurityIcon,
  Settings as SettingsIcon,
  ImportExport as ApiIcon,
  Storage as StorageIcon,
  TrendingUp as TrendingUpIcon,
  Assignment as AssignmentIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Add as AddIcon,
  Visibility as ViewIcon,
  Link as LinkIcon,
  Search as SearchIcon,
  AccountBox as RoleIcon,
  GroupWork as TeamIcon,
  SupervisorAccount as MemberIcon,
  Computer as MonitorIcon,
  Assessment as AnalyticsIcon,
  CheckCircle as CheckCircleIcon,
  Block as BlockIcon
} from '@material-ui/icons';
import { makeStyles } from '@material-ui/core/styles';

// 导入现代化组件
import {
  ResponsiveManagementLayout,
  ResponsiveGrid,
  ResponsiveCard,
  ResponsiveDataDisplay
} from '@api-build-example/shared-ui/components/ResponsiveManagementLayout';
import {
  ModernStatsCard,
  ModernSearchField,
  ModernActionButtons,
  ModernStatusChip,
  ModernTableToolbar,
  ModernPageHeader,
  ModernEmptyState
} from '@api-build-example/shared-ui/components/ModernManagementUI';

// 导入配置
import {
  MANAGEMENT_NAVIGATION,
  MANAGEMENT_CATEGORIES,
  QUICK_ACTIONS
} from '../../config/managementArchitecture';

const useStyles = makeStyles((theme) => ({
  root: {
    backgroundColor: theme.palette.background.default,
  },
  tabContent: {
    marginTop: theme.spacing(3),
  },
  quickActionCard: {
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'translateY(-4px)',
      boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
    },
  },
  userAvatar: {
    backgroundColor: theme.palette.primary.main,
  },
  statusActive: {
    color: theme.palette.success.main,
  },
  statusInactive: {
    color: theme.palette.error.main,
  },
  tableContainer: {
    marginTop: theme.spacing(2),
  },
  searchField: {
    marginBottom: theme.spacing(2),
  },
  actionButton: {
    marginLeft: theme.spacing(1),
  },
  tabPanel: {
    padding: theme.spacing(3, 0),
  }
}));

import { ModernUserDashboard } from '@api-build-example/user-management';
import { ModernDatasetDashboard } from '@api-build-example/dataset-management';

import ApiManagement from './components/ApiManagement';
import SystemSettings from './components/SystemSettings';

// TabPanel组件
function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          {children}
        </Box>
      )}
    </div>
  );
}

const UnifiedManagementPage = () => {
  const classes = useStyles();
  const [currentTab, setCurrentTab] = useState(0);
  
  // 搜索状态
  const [userSearchQuery, setUserSearchQuery] = useState('');
  const [groupSearchQuery, setGroupSearchQuery] = useState('');
  const [apiSearchQuery, setApiSearchQuery] = useState('');
  // 删除数据集管理的本地搜索状态
  // const [datasetSearchQuery, setDatasetSearchQuery] = useState('');
  
  // 统计数据
  const [stats, setStats] = useState({
    totalUsers: 156,
    totalGroups: 12,
    totalApis: 42,
    totalDatasets: 28,
    dailyVisits: 1240,
    activeUsers: 89,
    activeConnections: 15
  });

  useEffect(() => {
    // 在这里可以保留获取统计数据的逻辑，或者如果组件也处理这个逻辑，则可以删除
  }, []);
  
  // 统计数据配置
  const statsData = [
    {
      label: '总用户数',
      value: stats.totalUsers.toLocaleString(),
      icon: PeopleIcon,
      trend: 12
    },
    {
      label: 'API总数',
      value: stats.totalApis,
      icon: ApiIcon,
      trend: 8
    },
    {
      label: '数据集总数',
      value: stats.totalDatasets,
      icon: StorageIcon,
      trend: -3
    },
    {
      label: '活跃连接',
      value: stats.activeConnections,
      icon: LinkIcon,
      trend: 25
    }
  ];
  
  // 导航配置
  const navigationItems = MANAGEMENT_NAVIGATION.map(item => ({
    ...item,
    onClick: () => {
      // 根据导航项设置对应的tab
      switch(item.id) {
        case 'overview':
          setCurrentTab(0);
          break;
        case 'user_access':
          setCurrentTab(1);
          break;
        case 'resource_management':
          setCurrentTab(2);
          break;
        case 'system_config':
          setCurrentTab(4);
          break;
        default:
          break;
      }
    }
  }));

  const tabLabels = ['概览', '用户管理', 'API管理', '数据集管理', '系统设置'];
  
  return (
    <ResponsiveManagementLayout
      title="管理控制台"
      navigation={navigationItems}
      currentPath="/admin"
      user={{ name: '管理员', avatar: null }}
      notifications={3}
      showFab={true}
      fabAction={() => console.log('快速添加')}
      // 关闭管理页内部的头部与侧边栏，复用主应用 Layout 的导航
      showHeader={false}
      showSidebar={false}
    >
      {/* 原有内容保持不变 */}
      <Box className={classes.root}>
        <Paper>
          <Tabs
            value={currentTab}
            onChange={(e, newValue) => setCurrentTab(newValue)}
            indicatorColor="primary"
            textColor="primary"
            variant="scrollable"
            scrollButtons="auto"
          >
            {tabLabels.map((label, index) => (
              <Tab key={index} label={label} />
            ))}
          </Tabs>
        </Paper>
        
        <Box className={classes.tabContent}>
          <TabPanel value={currentTab} index={0}>
            <ResponsiveGrid>
              {statsData.map((stat, index) => (
                <ModernStatsCard
                  key={index}
                  title={stat.label}
                  value={stat.value}
                  icon={stat.icon}
                  trend={stat.trend}
                />
              ))}
            </ResponsiveGrid>
            
            <Box mt={4}>
              <Typography variant="h6" gutterBottom>
                快速操作
              </Typography>
              <ResponsiveGrid>
                <Card className={classes.quickActionCard}>
                  <CardContent>
                    <Box display="flex" alignItems="center">
                      <AddIcon color="primary" />
                      <Box ml={2}>
                        <Typography variant="subtitle1">添加用户</Typography>
                        <Typography variant="body2" color="textSecondary">
                          创建新的系统用户
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
                
                <Card className={classes.quickActionCard}>
                  <CardContent>
                    <Box display="flex" alignItems="center">
                      <ApiIcon color="primary" />
                      <Box ml={2}>
                        <Typography variant="subtitle1">创建API</Typography>
                        <Typography variant="body2" color="textSecondary">
                          快速创建新的API接口
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
                
                <Card className={classes.quickActionCard}>
                  <CardContent>
                    <Box display="flex" alignItems="center">
                      <StorageIcon color="primary" />
                      <Box ml={2}>
                        <Typography variant="subtitle1">导入数据集</Typography>
                        <Typography variant="body2" color="textSecondary">
                          导入新的数据集
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </ResponsiveGrid>
            </Box>
          </TabPanel>
          
          <TabPanel value={currentTab} index={1}>
            <ModernUserDashboard />
          </TabPanel>
          <TabPanel value={currentTab} index={2}>
            <ApiManagement 
              searchTerm={apiSearchQuery} 
              handleSearchChange={(e) => setApiSearchQuery(e.target.value)} 
            />
          </TabPanel>
          <TabPanel value={currentTab} index={3}>
            <ModernDatasetDashboard />
          </TabPanel>
          <TabPanel value={currentTab} index={4}>
            <SystemSettings />
          </TabPanel>
        </Box>
      </Box>
    </ResponsiveManagementLayout>
  );
};

export default UnifiedManagementPage;