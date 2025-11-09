/**
 * 管理中心页面 - 统一管理界面
 * 将API管理、数据集管理、用户管理和管理控制台整合到一个标签页界面中
 */

import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Tabs,
  Tab,
  Paper,
  Container,
  Grid,
  Card,
  CardContent,
  IconButton,
  Tooltip
} from '@material-ui/core';
import {
  Dashboard as DashboardIcon,
  People as PeopleIcon,
  ImportExport as ApiIcon,
  Storage as StorageIcon,
  Settings as SettingsIcon,
  TrendingUp as AnalyticsIcon,
  Security as SecurityIcon,
  SupervisorAccount as AdminIcon
} from '@material-ui/icons';
import { makeStyles } from '@material-ui/core/styles';

// 导入现代化组件
import {
  ResponsiveManagementLayout,
  ResponsiveGrid,
  ResponsiveCard
} from '@api-build-example/shared-ui/components/ResponsiveManagementLayout';
import {
  ModernStatsCard,
  ModernPageHeader
} from '@api-build-example/shared-ui/components/ModernManagementUI';

// 导入管理功能组件
import { ModernUserDashboard } from '@api-build-example/user-management';
import { ModernDatasetDashboard } from '@api-build-example/dataset-management';
import { ModernApiDashboard } from '@api-build-example/api-management';

// 导入本地组件
import ApiManagement from './admin/components/ApiManagement';
import SystemSettings from './admin/components/SystemSettings';

const useStyles = makeStyles((theme) => ({
  root: {
    flexGrow: 1,
    backgroundColor: theme.palette.background.default,
    minHeight: '100vh'
  },
  container: {
    paddingTop: theme.spacing(3),
    paddingBottom: theme.spacing(3)
  },
  tabsContainer: {
    backgroundColor: theme.palette.background.paper,
    borderRadius: theme.shape.borderRadius,
    marginBottom: theme.spacing(3),
    boxShadow: theme.shadows[1]
  },
  tabPanel: {
    padding: theme.spacing(3, 0)
  },
  statsGrid: {
    marginBottom: theme.spacing(4)
  },
  quickActionCard: {
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: theme.shadows[4]
    }
  },
  tabIcon: {
    marginRight: theme.spacing(1)
  },
  headerCard: {
    background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
    color: theme.palette.primary.contrastText,
    marginBottom: theme.spacing(3)
  }
}));

// TabPanel组件
function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`management-tabpanel-${index}`}
      aria-labelledby={`management-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box className={props.className}>
          {children}
        </Box>
      )}
    </div>
  );
}

const ManagementCenter = () => {
  const classes = useStyles();
  const [currentTab, setCurrentTab] = useState(0);
  
  // 统计数据状态
  const [stats, setStats] = useState({
    totalUsers: 156,
    totalApis: 42,
    totalDatasets: 28,
    activeConnections: 15,
    dailyRequests: 1240,
    systemHealth: 98
  });

  useEffect(() => {
    // 这里可以添加获取统计数据的API调用
    // fetchManagementStats();
  }, []);

  const handleTabChange = (event, newValue) => {
    setCurrentTab(newValue);
  };

  // 标签页配置
  const tabs = [
    {
      label: '概览',
      icon: DashboardIcon,
      component: 'overview'
    },
    {
      label: 'API管理',
      icon: ApiIcon,
      component: 'api'
    },
    {
      label: '数据集管理',
      icon: StorageIcon,
      component: 'dataset'
    },
    {
      label: '用户管理',
      icon: PeopleIcon,
      component: 'user'
    },
    {
      label: '管理控制台',
      icon: AdminIcon,
      component: 'admin'
    }
  ];

  // 统计数据配置
  const statsData = [
    {
      label: '总用户数',
      value: stats.totalUsers.toLocaleString(),
      icon: PeopleIcon,
      trend: 12,
      color: 'primary'
    },
    {
      label: 'API总数',
      value: stats.totalApis.toLocaleString(),
      icon: ApiIcon,
      trend: 8,
      color: 'secondary'
    },
    {
      label: '数据集总数',
      value: stats.totalDatasets.toLocaleString(),
      icon: StorageIcon,
      trend: -3,
      color: 'info'
    },
    {
      label: '活跃连接',
      value: stats.activeConnections.toLocaleString(),
      icon: AnalyticsIcon,
      trend: 25,
      color: 'success'
    },
    {
      label: '日请求量',
      value: stats.dailyRequests.toLocaleString(),
      icon: TrendingUpIcon,
      trend: 15,
      color: 'warning'
    },
    {
      label: '系统健康度',
      value: `${stats.systemHealth}%`,
      icon: SecurityIcon,
      trend: 2,
      color: 'error'
    }
  ];

  // 快速操作配置
  const quickActions = [
    {
      title: '创建新用户',
      description: '添加新的系统用户账户',
      icon: PeopleIcon,
      action: () => setCurrentTab(3)
    },
    {
      title: '创建API',
      description: '快速创建新的API接口',
      icon: ApiIcon,
      action: () => setCurrentTab(1)
    },
    {
      title: '导入数据集',
      description: '上传或导入新的数据集',
      icon: StorageIcon,
      action: () => setCurrentTab(2)
    },
    {
      title: '系统设置',
      description: '配置系统参数和权限',
      icon: SettingsIcon,
      action: () => setCurrentTab(4)
    }
  ];

  return (
    <div className={classes.root}>
      <Container maxWidth="xl" className={classes.container}>
        {/* 页面头部 */}
        <Card className={classes.headerCard}>
          <CardContent>
            <Box display="flex" alignItems="center" justifyContent="space-between">
              <Box>
                <Typography variant="h4" component="h1" gutterBottom>
                  管理中心
                </Typography>
                <Typography variant="subtitle1">
                  统一管理平台的API、数据集、用户和系统设置
                </Typography>
              </Box>
              <AdminIcon style={{ fontSize: 64, opacity: 0.7 }} />
            </Box>
          </CardContent>
        </Card>

        {/* 标签页导航 */}
        <Paper className={classes.tabsContainer}>
          <Tabs
            value={currentTab}
            onChange={handleTabChange}
            indicatorColor="primary"
            textColor="primary"
            variant="scrollable"
            scrollButtons="auto"
          >
            {tabs.map((tab, index) => (
              <Tab
                key={index}
                label={
                  <Box display="flex" alignItems="center">
                    <tab.icon className={classes.tabIcon} />
                    {tab.label}
                  </Box>
                }
              />
            ))}
          </Tabs>
        </Paper>

        {/* 标签页内容 */}
        {/* 概览页面 */}
        <TabPanel value={currentTab} index={0} className={classes.tabPanel}>
          <Grid container spacing={3} className={classes.statsGrid}>
            {statsData.map((stat, index) => (
              <Grid item xs={12} sm={6} md={4} lg={2} key={index}>
                <ModernStatsCard
                  title={stat.label}
                  value={stat.value}
                  icon={stat.icon}
                  trend={stat.trend}
                  color={stat.color}
                />
              </Grid>
            ))}
          </Grid>

          <Typography variant="h6" gutterBottom>
            快速操作
          </Typography>
          <Grid container spacing={3}>
            {quickActions.map((action, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card 
                  className={classes.quickActionCard}
                  onClick={action.action}
                >
                  <CardContent>
                    <Box display="flex" alignItems="center" mb={2}>
                      <action.icon color="primary" style={{ marginRight: 16 }} />
                      <Typography variant="h6" component="h3">
                        {action.title}
                      </Typography>
                    </Box>
                    <Typography variant="body2" color="textSecondary">
                      {action.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </TabPanel>

        {/* API管理页面 */}
        <TabPanel value={currentTab} index={1} className={classes.tabPanel}>
          <ModernApiDashboard />
        </TabPanel>

        {/* 数据集管理页面 */}
        <TabPanel value={currentTab} index={2} className={classes.tabPanel}>
          <ModernDatasetDashboard />
        </TabPanel>

        {/* 用户管理页面 */}
        <TabPanel value={currentTab} index={3} className={classes.tabPanel}>
          <ModernUserDashboard />
        </TabPanel>

        {/* 管理控制台页面 */}
        <TabPanel value={currentTab} index={4} className={classes.tabPanel}>
          <SystemSettings />
        </TabPanel>
      </Container>
    </div>
  );
};

export default ManagementCenter;