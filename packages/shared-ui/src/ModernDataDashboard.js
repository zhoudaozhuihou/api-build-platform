import React, { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Grid,
  Box,
  Paper,
  IconButton,
  Tooltip,
  Switch,
  FormControlLabel
} from '@material-ui/core';
import {
  Dashboard as DashboardIcon,
  TrendingUp as TrendingUpIcon,
  Assessment as AssessmentIcon,
  Refresh as RefreshIcon,
  Settings as SettingsIcon
} from '@material-ui/icons';
import { makeStyles } from '@material-ui/core/styles';

const useStyles = makeStyles((theme) => ({
  root: {
    padding: theme.spacing(3),
    backgroundColor: '#f5f5f5',
    minHeight: '100vh'
  },
  header: {
    marginBottom: theme.spacing(3),
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  card: {
    height: '100%',
    transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: theme.shadows[8]
    }
  },
  metricCard: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    '& .MuiTypography-root': {
      color: 'white'
    }
  },
  chartCard: {
    padding: theme.spacing(2),
    height: 300
  },
  metric: {
    textAlign: 'center',
    padding: theme.spacing(2)
  },
  metricValue: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    marginBottom: theme.spacing(1)
  },
  metricLabel: {
    fontSize: '0.9rem',
    opacity: 0.8
  },
  controls: {
    display: 'flex',
    gap: theme.spacing(1),
    alignItems: 'center'
  }
}));

// Mock data generator
const generateMockData = () => {
  const now = new Date();
  const data = [];
  
  for (let i = 0; i < 30; i++) {
    const date = new Date(now.getTime() - (29 - i) * 24 * 60 * 60 * 1000);
    data.push({
      date: date.toISOString().split('T')[0],
      users: Math.floor(Math.random() * 1000) + 500,
      revenue: Math.floor(Math.random() * 5000) + 2000,
      orders: Math.floor(Math.random() * 200) + 100,
      conversion: (Math.random() * 5 + 2).toFixed(2)
    });
  }
  
  return data;
};

const MetricCard = ({ title, value, icon, trend, color = 'primary' }) => {
  const classes = useStyles();
  
  return (
    <Card className={`${classes.card} ${classes.metricCard}`}>
      <CardContent className={classes.metric}>
        <Box display="flex" justifyContent="center" mb={1}>
          {icon}
        </Box>
        <Typography variant="h3" className={classes.metricValue}>
          {value}
        </Typography>
        <Typography variant="body2" className={classes.metricLabel}>
          {title}
        </Typography>
        {trend && (
          <Box display="flex" alignItems="center" justifyContent="center" mt={1}>
            <TrendingUpIcon fontSize="small" />
            <Typography variant="caption" style={{ marginLeft: 4 }}>
              +{trend}%
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

const SimpleChart = ({ data, type = 'line', height = 200 }) => {
  const maxValue = Math.max(...data.map(d => d.value));
  const minValue = Math.min(...data.map(d => d.value));
  const range = maxValue - minValue;
  
  if (type === 'bar') {
    const barWidth = 300 / data.length - 2;
    
    return (
      <svg width="100%" height={height} viewBox="0 0 300 200">
        {data.map((point, index) => {
          const barHeight = ((point.value - minValue) / range) * 160;
          const x = index * (300 / data.length) + 1;
          const y = 180 - barHeight;
          
          return (
            <rect
              key={index}
              x={x}
              y={y}
              width={barWidth}
              height={barHeight}
              fill="#667eea"
              opacity={0.8}
            />
          );
        })}
      </svg>
    );
  }
  
  // Line chart
  const points = data.map((point, index) => {
    const x = (index / (data.length - 1)) * 280 + 10;
    const y = 180 - ((point.value - minValue) / range) * 160;
    return `${x},${y}`;
  }).join(' ');
  
  return (
    <svg width="100%" height={height} viewBox="0 0 300 200">
      <polyline
        points={points}
        fill="none"
        stroke="#667eea"
        strokeWidth="2"
      />
      {data.map((point, index) => {
        const x = (index / (data.length - 1)) * 280 + 10;
        const y = 180 - ((point.value - minValue) / range) * 160;
        
        return (
          <circle
            key={index}
            cx={x}
            cy={y}
            r="3"
            fill="#667eea"
          />
        );
      })}
    </svg>
  );
};

const ModernDataDashboard = () => {
  const classes = useStyles();
  const [data, setData] = useState([]);
  const [autoRefresh, setAutoRefresh] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  
  useEffect(() => {
    const mockData = generateMockData();
    setData(mockData);
  }, []);
  
  useEffect(() => {
    let interval;
    if (autoRefresh) {
      interval = setInterval(() => {
        const mockData = generateMockData();
        setData(mockData);
        setLastUpdated(new Date());
      }, 30000); // Refresh every 30 seconds
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [autoRefresh]);
  
  const handleRefresh = () => {
    const mockData = generateMockData();
    setData(mockData);
    setLastUpdated(new Date());
  };
  
  const currentData = data.length > 0 ? data[data.length - 1] : {};
  const chartData = data.slice(-7).map((item, index) => ({
    label: item.date,
    value: item.users || 0
  }));
  
  const revenueData = data.slice(-7).map((item, index) => ({
    label: item.date,
    value: item.revenue || 0
  }));
  
  return (
    <div className={classes.root}>
      <div className={classes.header}>
        <Typography variant="h4" component="h1">
          数据仪表板
        </Typography>
        <div className={classes.controls}>
          <FormControlLabel
            control={
              <Switch
                checked={autoRefresh}
                onChange={(e) => setAutoRefresh(e.target.checked)}
                color="primary"
              />
            }
            label="自动刷新"
          />
          <Tooltip title="刷新数据">
            <IconButton onClick={handleRefresh}>
              <RefreshIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="设置">
            <IconButton>
              <SettingsIcon />
            </IconButton>
          </Tooltip>
        </div>
      </div>
      
      <Grid container spacing={3}>
        {/* Metrics Row */}
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="总用户数"
            value={currentData.users || 0}
            icon={<DashboardIcon fontSize="large" />}
            trend="12.5"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="总收入"
            value={`¥${(currentData.revenue || 0).toLocaleString()}`}
            icon={<TrendingUpIcon fontSize="large" />}
            trend="8.2"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="订单数"
            value={currentData.orders || 0}
            icon={<AssessmentIcon fontSize="large" />}
            trend="15.3"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="转化率"
            value={`${currentData.conversion || 0}%`}
            icon={<DashboardIcon fontSize="large" />}
            trend="3.1"
          />
        </Grid>
        
        {/* Charts Row */}
        <Grid item xs={12} md={6}>
          <Card className={classes.card}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                用户趋势 (最近7天)
              </Typography>
              <Box className={classes.chartCard}>
                <SimpleChart data={chartData} type="line" height={200} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} md={6}>
          <Card className={classes.card}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                收入趋势 (最近7天)
              </Typography>
              <Box className={classes.chartCard}>
                <SimpleChart data={revenueData} type="bar" height={200} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
        
        {/* Status Info */}
        <Grid item xs={12}>
          <Paper style={{ padding: 16, textAlign: 'center' }}>
            <Typography variant="body2" color="textSecondary">
              最后更新: {lastUpdated.toLocaleString()} | 
              自动刷新: {autoRefresh ? '开启' : '关闭'} | 
              数据点: {data.length}
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </div>
  );
};

export default ModernDataDashboard;
export { MetricCard, SimpleChart };