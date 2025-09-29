import React, { useState, useEffect, useMemo } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Grid,
  Box,
  Paper,
  IconButton,
  Tooltip,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Chip,
  Button,
  Switch,
  FormControlLabel,
  Slider
} from '@material-ui/core';
import {
  Timeline as TimelineIcon,
  BarChart as BarChartIcon,
  PieChart as PieChartIcon,
  ShowChart as LineChartIcon,
  FilterList as FilterIcon,
  GetApp as ExportIcon,
  Fullscreen as FullscreenIcon,
  ZoomIn as ZoomInIcon,
  ZoomOut as ZoomOutIcon
} from '@material-ui/icons';
import { makeStyles } from '@material-ui/core/styles';

const useStyles = makeStyles((theme) => ({
  root: {
    padding: theme.spacing(2)
  },
  chartContainer: {
    position: 'relative',
    height: 400,
    padding: theme.spacing(2),
    border: '1px solid #e0e0e0',
    borderRadius: theme.shape.borderRadius,
    backgroundColor: '#fafafa'
  },
  controls: {
    display: 'flex',
    gap: theme.spacing(1),
    alignItems: 'center',
    marginBottom: theme.spacing(2),
    flexWrap: 'wrap'
  },
  chartHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing(2)
  },
  filterChip: {
    margin: theme.spacing(0.5)
  },
  dashboardGrid: {
    minHeight: '100vh',
    backgroundColor: '#f5f5f5'
  },
  dashboardCard: {
    height: '100%',
    transition: 'transform 0.2s ease-in-out',
    '&:hover': {
      transform: 'translateY(-2px)'
    }
  },
  legend: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: theme.spacing(1),
    marginTop: theme.spacing(1)
  },
  legendItem: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(0.5)
  },
  legendColor: {
    width: 12,
    height: 12,
    borderRadius: 2
  }
}));

// Enhanced SVG Chart Components
const EnhancedLineChart = ({ data, width = 400, height = 300, showGrid = true, animated = true }) => {
  const [animationProgress, setAnimationProgress] = useState(0);
  
  useEffect(() => {
    if (animated) {
      const timer = setTimeout(() => setAnimationProgress(1), 100);
      return () => clearTimeout(timer);
    } else {
      setAnimationProgress(1);
    }
  }, [animated]);
  
  if (!data || data.length === 0) return null;
  
  const maxValue = Math.max(...data.map(d => d.value));
  const minValue = Math.min(...data.map(d => d.value));
  const range = maxValue - minValue || 1;
  
  const padding = 40;
  const chartWidth = width - padding * 2;
  const chartHeight = height - padding * 2;
  
  const points = data.map((point, index) => {
    const x = padding + (index / (data.length - 1)) * chartWidth;
    const y = padding + chartHeight - ((point.value - minValue) / range) * chartHeight;
    return { x, y, ...point };
  });
  
  const pathData = points.map((point, index) => 
    `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`
  ).join(' ');
  
  const animatedPathData = points.slice(0, Math.ceil(points.length * animationProgress))
    .map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`)
    .join(' ');
  
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      {/* Grid */}
      {showGrid && (
        <g opacity="0.3">
          {[0, 0.25, 0.5, 0.75, 1].map(ratio => (
            <line
              key={ratio}
              x1={padding}
              y1={padding + chartHeight * ratio}
              x2={padding + chartWidth}
              y2={padding + chartHeight * ratio}
              stroke="#ccc"
              strokeWidth="1"
            />
          ))}
          {data.map((_, index) => {
            const x = padding + (index / (data.length - 1)) * chartWidth;
            return (
              <line
                key={index}
                x1={x}
                y1={padding}
                x2={x}
                y2={padding + chartHeight}
                stroke="#ccc"
                strokeWidth="1"
              />
            );
          })}
        </g>
      )}
      
      {/* Area fill */}
      <path
        d={`${animatedPathData} L ${points[Math.ceil(points.length * animationProgress) - 1]?.x || padding} ${padding + chartHeight} L ${padding} ${padding + chartHeight} Z`}
        fill="url(#gradient)"
        opacity="0.3"
      />
      
      {/* Line */}
      <path
        d={animatedPathData}
        fill="none"
        stroke="#667eea"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      
      {/* Points */}
      {points.slice(0, Math.ceil(points.length * animationProgress)).map((point, index) => (
        <circle
          key={index}
          cx={point.x}
          cy={point.y}
          r="4"
          fill="#667eea"
          stroke="white"
          strokeWidth="2"
        >
          <title>{`${point.label}: ${point.value}`}</title>
        </circle>
      ))}
      
      {/* Gradient definition */}
      <defs>
        <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#667eea" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#667eea" stopOpacity="0.1" />
        </linearGradient>
      </defs>
    </svg>
  );
};

const EnhancedBarChart = ({ data, width = 400, height = 300, showValues = true, animated = true }) => {
  const [animationProgress, setAnimationProgress] = useState(0);
  
  useEffect(() => {
    if (animated) {
      const timer = setTimeout(() => setAnimationProgress(1), 100);
      return () => clearTimeout(timer);
    } else {
      setAnimationProgress(1);
    }
  }, [animated]);
  
  if (!data || data.length === 0) return null;
  
  const maxValue = Math.max(...data.map(d => d.value));
  const padding = 40;
  const chartWidth = width - padding * 2;
  const chartHeight = height - padding * 2;
  const barWidth = chartWidth / data.length * 0.8;
  const barSpacing = chartWidth / data.length * 0.2;
  
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      {data.map((item, index) => {
        const barHeight = (item.value / maxValue) * chartHeight * animationProgress;
        const x = padding + index * (barWidth + barSpacing) + barSpacing / 2;
        const y = padding + chartHeight - barHeight;
        
        return (
          <g key={index}>
            <rect
              x={x}
              y={y}
              width={barWidth}
              height={barHeight}
              fill={`hsl(${240 + index * 30}, 70%, 60%)`}
              rx="4"
            >
              <title>{`${item.label}: ${item.value}`}</title>
            </rect>
            {showValues && (
              <text
                x={x + barWidth / 2}
                y={y - 5}
                textAnchor="middle"
                fontSize="12"
                fill="#333"
              >
                {item.value}
              </text>
            )}
            <text
              x={x + barWidth / 2}
              y={padding + chartHeight + 15}
              textAnchor="middle"
              fontSize="10"
              fill="#666"
            >
              {item.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

const EnhancedPieChart = ({ data, width = 300, height = 300, showLabels = true }) => {
  if (!data || data.length === 0) return null;
  
  const total = data.reduce((sum, item) => sum + item.value, 0);
  const centerX = width / 2;
  const centerY = height / 2;
  const radius = Math.min(width, height) / 2 - 20;
  
  let currentAngle = -Math.PI / 2;
  
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      {data.map((item, index) => {
        const sliceAngle = (item.value / total) * 2 * Math.PI;
        const startAngle = currentAngle;
        const endAngle = currentAngle + sliceAngle;
        
        const x1 = centerX + radius * Math.cos(startAngle);
        const y1 = centerY + radius * Math.sin(startAngle);
        const x2 = centerX + radius * Math.cos(endAngle);
        const y2 = centerY + radius * Math.sin(endAngle);
        
        const largeArcFlag = sliceAngle > Math.PI ? 1 : 0;
        
        const pathData = [
          `M ${centerX} ${centerY}`,
          `L ${x1} ${y1}`,
          `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
          'Z'
        ].join(' ');
        
        currentAngle += sliceAngle;
        
        const labelAngle = startAngle + sliceAngle / 2;
        const labelX = centerX + (radius * 0.7) * Math.cos(labelAngle);
        const labelY = centerY + (radius * 0.7) * Math.sin(labelAngle);
        
        return (
          <g key={index}>
            <path
              d={pathData}
              fill={`hsl(${index * 360 / data.length}, 70%, 60%)`}
              stroke="white"
              strokeWidth="2"
            >
              <title>{`${item.label}: ${item.value} (${((item.value / total) * 100).toFixed(1)}%)`}</title>
            </path>
            {showLabels && (
              <text
                x={labelX}
                y={labelY}
                textAnchor="middle"
                fontSize="12"
                fill="white"
                fontWeight="bold"
              >
                {((item.value / total) * 100).toFixed(1)}%
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
};

const EnhancedChart = ({ data, type = 'line', title, ...props }) => {
  const classes = useStyles();
  const [chartType, setChartType] = useState(type);
  const [showGrid, setShowGrid] = useState(true);
  const [animated, setAnimated] = useState(true);
  
  const renderChart = () => {
    switch (chartType) {
      case 'bar':
        return <EnhancedBarChart data={data} showGrid={showGrid} animated={animated} {...props} />;
      case 'pie':
        return <EnhancedPieChart data={data} {...props} />;
      default:
        return <EnhancedLineChart data={data} showGrid={showGrid} animated={animated} {...props} />;
    }
  };
  
  return (
    <Card className={classes.dashboardCard}>
      <CardContent>
        <div className={classes.chartHeader}>
          <Typography variant="h6">{title}</Typography>
          <div className={classes.controls}>
            <FormControl size="small" style={{ minWidth: 100 }}>
              <Select
                value={chartType}
                onChange={(e) => setChartType(e.target.value)}
              >
                <MenuItem value="line">折线图</MenuItem>
                <MenuItem value="bar">柱状图</MenuItem>
                <MenuItem value="pie">饼图</MenuItem>
              </Select>
            </FormControl>
            {chartType !== 'pie' && (
              <FormControlLabel
                control={
                  <Switch
                    checked={showGrid}
                    onChange={(e) => setShowGrid(e.target.checked)}
                    size="small"
                  />
                }
                label="网格"
              />
            )}
            <FormControlLabel
              control={
                <Switch
                  checked={animated}
                  onChange={(e) => setAnimated(e.target.checked)}
                  size="small"
                />
              }
              label="动画"
            />
            <Tooltip title="导出">
              <IconButton size="small">
                <ExportIcon />
              </IconButton>
            </Tooltip>
          </div>
        </div>
        <div className={classes.chartContainer}>
          {renderChart()}
        </div>
      </CardContent>
    </Card>
  );
};

const DashboardLayout = ({ children, title = "数据仪表板" }) => {
  const classes = useStyles();
  const [filters, setFilters] = useState([]);
  const [dateRange, setDateRange] = useState([0, 30]);
  
  const handleAddFilter = (filter) => {
    setFilters([...filters, filter]);
  };
  
  const handleRemoveFilter = (index) => {
    setFilters(filters.filter((_, i) => i !== index));
  };
  
  return (
    <div className={classes.root}>
      <Paper style={{ padding: 16, marginBottom: 16 }}>
        <div className={classes.chartHeader}>
          <Typography variant="h4">{title}</Typography>
          <div className={classes.controls}>
            <FormControl size="small" style={{ minWidth: 120 }}>
              <InputLabel>时间范围</InputLabel>
              <Select defaultValue="30">
                <MenuItem value="7">最近7天</MenuItem>
                <MenuItem value="30">最近30天</MenuItem>
                <MenuItem value="90">最近90天</MenuItem>
              </Select>
            </FormControl>
            <Button
              startIcon={<FilterIcon />}
              onClick={() => handleAddFilter(`Filter ${filters.length + 1}`)}
            >
              添加筛选
            </Button>
            <Button startIcon={<ExportIcon />}>
              导出数据
            </Button>
          </div>
        </div>
        
        {filters.length > 0 && (
          <Box mt={2}>
            <Typography variant="subtitle2" gutterBottom>
              当前筛选条件:
            </Typography>
            {filters.map((filter, index) => (
              <Chip
                key={index}
                label={filter}
                onDelete={() => handleRemoveFilter(index)}
                className={classes.filterChip}
                color="primary"
                variant="outlined"
              />
            ))}
          </Box>
        )}
        
        <Box mt={2}>
          <Typography variant="subtitle2" gutterBottom>
            数据范围: {dateRange[0]} - {dateRange[1]} 天
          </Typography>
          <Slider
            value={dateRange}
            onChange={(_, newValue) => setDateRange(newValue)}
            valueLabelDisplay="auto"
            min={0}
            max={365}
            style={{ width: 300 }}
          />
        </Box>
      </Paper>
      
      <Grid container spacing={3} className={classes.dashboardGrid}>
        {children}
      </Grid>
    </div>
  );
};

export {
  EnhancedChart,
  EnhancedLineChart,
  EnhancedBarChart,
  EnhancedPieChart,
  DashboardLayout
};

export default EnhancedChart;