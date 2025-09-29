/**
 * 数据可视化演示页面
 * 展示改进后的图表和仪表板功能
 */

import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  Grid,
  Button,
  ButtonGroup,
  Card,
  CardContent,
  Tabs,
  Tab,
  Divider
} from '@material-ui/core';
import {
  Dashboard as DashboardIcon,
  BarChart as BarChartIcon,
  ShowChart as LineChartIcon,
  PieChart as PieChartIcon,
  Assessment as AssessmentIcon
} from '@material-ui/icons';
import { makeStyles } from '@material-ui/core/styles';
import {
  ModernChart,
  ChartGrid,
  DashboardChart
} from '../../../../packages/shared-ui/src/ModernChartComponents';
import ModernDataDashboard from '../../../../packages/shared-ui/src/ModernDataDashboard';
import {
  EnhancedChart,
  DashboardLayout
} from '../../../../packages/shared-ui/src/EnhancedDataVisualization';

const useStyles = makeStyles((theme) => ({
  root: {
    backgroundColor: theme.palette.grey[50],
    minHeight: '100vh',
    paddingTop: theme.spacing(3),
    paddingBottom: theme.spacing(3),
  },
  section: {
    marginBottom: theme.spacing(4),
  },
  sectionTitle: {
    marginBottom: theme.spacing(2),
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
  },
  demoCard: {
    padding: theme.spacing(2),
  },
  tabPanel: {
    paddingTop: theme.spacing(2),
  },
}));

// 生成演示数据
const generateDemoData = (type, count = 6) => {
  const monthlyLabels = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];
  const categoryLabels = ['API调用', '数据处理', '用户活动', '系统监控', '文件上传', '报告生成'];
  const performanceLabels = ['响应时间', 'CPU使用率', '内存使用', '磁盘IO', '网络流量', '错误率'];
  
  let labels;
  switch (type) {
    case 'monthly':
      labels = monthlyLabels;
      break;
    case 'performance':
      labels = performanceLabels;
      break;
    default:
      labels = categoryLabels;
  }
  
  return Array.from({ length: count }, (_, index) => ({
    label: labels[index % labels.length],
    value: Math.floor(Math.random() * 100) + 10
  }));
};

// Tab面板组件
const TabPanel = ({ children, value, index, ...other }) => {
  const classes = useStyles();
  
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      className={classes.tabPanel}
      {...other}
    >
      {value === index && children}
    </div>
  );
};

// 单个图表演示组件
const ChartDemo = ({ title, description, children }) => {
  const classes = useStyles();
  
  return (
    <Card className={classes.demoCard}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          {title}
        </Typography>
        <Typography variant="body2" color="textSecondary" paragraph>
          {description}
        </Typography>
        {children}
      </CardContent>
    </Card>
  );
};

// 数据可视化演示页面
const DataVisualizationDemo = () => {
  const classes = useStyles();
  const [tabValue, setTabValue] = useState(0);
  
  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };
  
  // 演示数据
  const monthlyData = generateDemoData('monthly', 12);
  const categoryData = generateDemoData('category', 6);
  const performanceData = generateDemoData('performance', 6);
  
  // 图表网格数据
  const chartGridData = [
    {
      title: 'API调用趋势',
      data: monthlyData.slice(0, 6),
      type: 'line',
      height: 250
    },
    {
      title: '数据分布',
      data: categoryData,
      type: 'pie',
      height: 250
    },
    {
      title: '性能指标',
      data: performanceData,
      type: 'bar',
      height: 250
    },
    {
      title: '月度统计',
      data: monthlyData.slice(6),
      type: 'bar',
      height: 250
    }
  ];
  
  return (
    <Box className={classes.root}>
      <Container maxWidth="xl">
        <DashboardLayout
          title="数据可视化演示"
          actions={[
            <Button key="refresh" variant="outlined" startIcon={<AssessmentIcon />}>
              刷新数据
            </Button>
          ]}
        >
          {/* 演示选项卡 */}
          <Paper>
            <Tabs value={tabValue} onChange={handleTabChange} indicatorColor="primary">
              <Tab label="单个图表" icon={<BarChartIcon />} />
              <Tab label="图表网格" icon={<DashboardIcon />} />
              <Tab label="完整仪表板" icon={<AssessmentIcon />} />
            </Tabs>
            
            {/* 单个图表演示 */}
            <TabPanel value={tabValue} index={0}>
              <Box className={classes.section}>
                <Typography variant="h5" className={classes.sectionTitle}>
                  <BarChartIcon />
                  单个图表组件演示
                </Typography>
                
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <ChartDemo
                      title="柱状图"
                      description="展示分类数据的对比，支持交互和动画效果"
                    >
                      <ModernChart
                        title="月度数据统计"
                        data={monthlyData.slice(0, 6)}
                        type="bar"
                        height={300}
                        onExport={() => console.log('导出柱状图')}
                        onRefresh={() => console.log('刷新柱状图')}
                      />
                    </ChartDemo>
                  </Grid>
                  
                  <Grid item xs={12} md={6}>
                    <ChartDemo
                      title="折线图"
                      description="展示数据趋势变化，适合时间序列数据"
                    >
                      <ModernChart
                        title="趋势分析"
                        data={monthlyData.slice(0, 8)}
                        type="line"
                        height={300}
                        onExport={() => console.log('导出折线图')}
                        onRefresh={() => console.log('刷新折线图')}
                      />
                    </ChartDemo>
                  </Grid>
                  
                  <Grid item xs={12} md={6}>
                    <ChartDemo
                      title="饼图"
                      description="展示数据占比关系，支持图例和百分比显示"
                    >
                      <ModernChart
                        title="分类占比"
                        data={categoryData}
                        type="pie"
                        height={300}
                        onExport={() => console.log('导出饼图')}
                        onRefresh={() => console.log('刷新饼图')}
                      />
                    </ChartDemo>
                  </Grid>
                  
                  <Grid item xs={12} md={6}>
                    <ChartDemo
                      title="仪表板图表"
                      description="集成了摘要信息的增强图表组件"
                    >
                      <DashboardChart
                        title="性能监控"
                        data={performanceData}
                        type="bar"
                        height={300}
                        showSummary={true}
                        summaryMetrics={[
                          { label: '平均值', value: '65.2' },
                          { label: '峰值', value: '98.5' },
                          { label: '状态', value: '正常' }
                        ]}
                      />
                    </ChartDemo>
                  </Grid>
                </Grid>
              </Box>
            </TabPanel>
            
            {/* 图表网格演示 */}
            <TabPanel value={tabValue} index={1}>
              <Box className={classes.section}>
                <Typography variant="h5" className={classes.sectionTitle}>
                  <DashboardIcon />
                  图表网格演示
                </Typography>
                
                <ChartDemo
                  title="多图表展示"
                  description="使用网格布局同时展示多个图表，适合仪表板场景"
                >
                  <ChartGrid charts={chartGridData} columns={2} />
                </ChartDemo>
              </Box>
            </TabPanel>
            
            {/* 完整仪表板演示 */}
            <TabPanel value={tabValue} index={2}>
              <Box className={classes.section}>
                <Typography variant="h5" className={classes.sectionTitle}>
                  <AssessmentIcon />
                  完整仪表板演示
                </Typography>
                
                <Typography variant="body1" color="textSecondary" paragraph>
                  这是一个完整的现代化数据仪表板，集成了关键指标、多种图表、实时动态、快捷操作等功能。
                </Typography>
                
                <ModernDataDashboard />
              </Box>
            </TabPanel>
          </Paper>
          
          {/* 功能特性说明 */}
          <Box className={classes.section}>
            <Paper style={{ padding: 24 }}>
              <Typography variant="h5" gutterBottom>
                功能特性
              </Typography>
              
              <Grid container spacing={3}>
                <Grid item xs={12} md={4}>
                  <Typography variant="h6" gutterBottom color="primary">
                    🎨 现代化设计
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    • 采用Material Design设计语言<br/>
                    • 支持主题定制和响应式布局<br/>
                    • 优雅的动画和交互效果
                  </Typography>
                </Grid>
                
                <Grid item xs={12} md={4}>
                  <Typography variant="h6" gutterBottom color="primary">
                    📊 丰富的图表类型
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    • 柱状图、折线图、饼图<br/>
                    • SVG矢量图形，支持缩放<br/>
                    • 交互式工具提示和图例
                  </Typography>
                </Grid>
                
                <Grid item xs={12} md={4}>
                  <Typography variant="h6" gutterBottom color="primary">
                    ⚡ 高性能体验
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    • 轻量级SVG渲染<br/>
                    • 数据懒加载和虚拟化<br/>
                    • 流畅的动画和过渡效果
                  </Typography>
                </Grid>
                
                <Grid item xs={12} md={4}>
                  <Typography variant="h6" gutterBottom color="primary">
                    🔧 灵活配置
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    • 可配置的图表选项<br/>
                    • 支持数据导出和刷新<br/>
                    • 自定义颜色和样式
                  </Typography>
                </Grid>
                
                <Grid item xs={12} md={4}>
                  <Typography variant="h6" gutterBottom color="primary">
                    📱 响应式设计
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    • 适配各种屏幕尺寸<br/>
                    • 移动端友好的交互<br/>
                    • 自适应布局和字体
                  </Typography>
                </Grid>
                
                <Grid item xs={12} md={4}>
                  <Typography variant="h6" gutterBottom color="primary">
                    🚀 易于集成
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    • 简单的API接口<br/>
                    • 完善的TypeScript支持<br/>
                    • 丰富的示例和文档
                  </Typography>
                </Grid>
              </Grid>
            </Paper>
          </Box>
        </DashboardLayout>
      </Container>
    </Box>
  );
};

export default DataVisualizationDemo;