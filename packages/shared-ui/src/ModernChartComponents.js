/**
 * Modern Chart Components
 * SVG-based interactive charts with modern styling
 */

import React, { useState } from 'react';
import { makeStyles } from '@material-ui/core/styles';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Tooltip
} from '@material-ui/core';

const useStyles = makeStyles((theme) => ({
  chartContainer: {
    width: '100%',
    height: 300,
    position: 'relative',
    '& svg': {
      width: '100%',
      height: '100%'
    }
  },
  chartCard: {
    height: '100%',
    transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: theme.shadows[8]
    }
  },
  chartTitle: {
    fontWeight: 600,
    marginBottom: theme.spacing(2)
  },
  legendItem: {
    display: 'flex',
    alignItems: 'center',
    marginRight: theme.spacing(2),
    marginBottom: theme.spacing(1)
  },
  legendColor: {
    width: 12,
    height: 12,
    borderRadius: 2,
    marginRight: theme.spacing(1)
  }
}));

// Color palette for charts
const CHART_COLORS = [
  '#3f51b5', '#f50057', '#ff9800', '#4caf50', '#9c27b0',
  '#00bcd4', '#795548', '#607d8b', '#e91e63', '#2196f3'
];

// SVG Bar Chart Component
const SVGBarChart = ({ data, title, width = 400, height = 300 }) => {
  const classes = useStyles();
  const [hoveredBar, setHoveredBar] = useState(null);
  
  if (!data || data.length === 0) return null;
  
  const maxValue = Math.max(...data.map(d => d.value));
  const barWidth = (width - 80) / data.length;
  const chartHeight = height - 60;
  
  return (
    <div className={classes.chartContainer}>
      <Typography variant="h6" className={classes.chartTitle}>
        {title}
      </Typography>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        {/* Y-axis */}
        <line x1="40" y1="20" x2="40" y2={chartHeight + 20} stroke="#e0e0e0" strokeWidth="1" />
        
        {/* X-axis */}
        <line x1="40" y1={chartHeight + 20} x2={width - 20} y2={chartHeight + 20} stroke="#e0e0e0" strokeWidth="1" />
        
        {/* Bars */}
        {data.map((item, index) => {
          const barHeight = (item.value / maxValue) * chartHeight;
          const x = 40 + index * barWidth + barWidth * 0.1;
          const y = chartHeight + 20 - barHeight;
          const isHovered = hoveredBar === index;
          
          return (
            <g key={index}>
              <rect
                x={x}
                y={y}
                width={barWidth * 0.8}
                height={barHeight}
                fill={isHovered ? CHART_COLORS[index % CHART_COLORS.length] : `${CHART_COLORS[index % CHART_COLORS.length]}CC`}
                onMouseEnter={() => setHoveredBar(index)}
                onMouseLeave={() => setHoveredBar(null)}
                style={{ cursor: 'pointer', transition: 'fill 0.2s' }}
              />
              
              {/* Value label */}
              {isHovered && (
                <text
                  x={x + barWidth * 0.4}
                  y={y - 5}
                  textAnchor="middle"
                  fontSize="12"
                  fill="#333"
                  fontWeight="bold"
                >
                  {item.value}
                </text>
              )}
              
              {/* X-axis labels */}
              <text
                x={x + barWidth * 0.4}
                y={chartHeight + 35}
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
    </div>
  );
};

// SVG Line Chart Component
const SVGLineChart = ({ data, title, width = 400, height = 300 }) => {
  const classes = useStyles();
  const [hoveredPoint, setHoveredPoint] = useState(null);
  
  if (!data || data.length === 0) return null;
  
  const maxValue = Math.max(...data.map(d => d.value));
  const minValue = Math.min(...data.map(d => d.value));
  const valueRange = maxValue - minValue || 1;
  const stepX = (width - 80) / (data.length - 1);
  const chartHeight = height - 60;
  
  // Generate path for line
  const pathData = data.map((item, index) => {
    const x = 40 + index * stepX;
    const y = chartHeight + 20 - ((item.value - minValue) / valueRange) * chartHeight;
    return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
  }).join(' ');
  
  return (
    <div className={classes.chartContainer}>
      <Typography variant="h6" className={classes.chartTitle}>
        {title}
      </Typography>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        {/* Grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((ratio, index) => {
          const y = chartHeight + 20 - ratio * chartHeight;
          return (
            <line
              key={index}
              x1="40"
              y1={y}
              x2={width - 20}
              y2={y}
              stroke="#f0f0f0"
              strokeWidth="1"
            />
          );
        })}
        
        {/* Y-axis */}
        <line x1="40" y1="20" x2="40" y2={chartHeight + 20} stroke="#e0e0e0" strokeWidth="2" />
        
        {/* X-axis */}
        <line x1="40" y1={chartHeight + 20} x2={width - 20} y2={chartHeight + 20} stroke="#e0e0e0" strokeWidth="2" />
        
        {/* Line path */}
        <path
          d={pathData}
          fill="none"
          stroke={CHART_COLORS[0]}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        
        {/* Data points */}
        {data.map((item, index) => {
          const x = 40 + index * stepX;
          const y = chartHeight + 20 - ((item.value - minValue) / valueRange) * chartHeight;
          const isHovered = hoveredPoint === index;
          
          return (
            <g key={index}>
              <circle
                cx={x}
                cy={y}
                r={isHovered ? 6 : 4}
                fill={CHART_COLORS[0]}
                stroke="white"
                strokeWidth="2"
                onMouseEnter={() => setHoveredPoint(index)}
                onMouseLeave={() => setHoveredPoint(null)}
                style={{ cursor: 'pointer', transition: 'r 0.2s' }}
              />
              
              {/* Value tooltip */}
              {isHovered && (
                <g>
                  <rect
                    x={x - 20}
                    y={y - 25}
                    width="40"
                    height="18"
                    fill="rgba(0,0,0,0.8)"
                    rx="4"
                  />
                  <text
                    x={x}
                    y={y - 12}
                    textAnchor="middle"
                    fontSize="10"
                    fill="white"
                    fontWeight="bold"
                  >
                    {item.value}
                  </text>
                </g>
              )}
              
              {/* X-axis labels */}
              <text
                x={x}
                y={chartHeight + 35}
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
    </div>
  );
};

// SVG Pie Chart Component
const SVGPieChart = ({ data, title, width = 300, height = 300 }) => {
  const classes = useStyles();
  const [hoveredSlice, setHoveredSlice] = useState(null);
  
  if (!data || data.length === 0) return null;
  
  const total = data.reduce((sum, item) => sum + item.value, 0);
  const centerX = width / 2;
  const centerY = height / 2;
  const radius = Math.min(width, height) / 2 - 40;
  
  let currentAngle = -Math.PI / 2; // Start from top
  
  const slices = data.map((item, index) => {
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
    
    currentAngle = endAngle;
    
    return {
      ...item,
      pathData,
      percentage: ((item.value / total) * 100).toFixed(1),
      color: CHART_COLORS[index % CHART_COLORS.length]
    };
  });
  
  return (
    <div className={classes.chartContainer}>
      <Typography variant="h6" className={classes.chartTitle}>
        {title}
      </Typography>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        {slices.map((slice, index) => {
          const isHovered = hoveredSlice === index;
          return (
            <path
              key={index}
              d={slice.pathData}
              fill={isHovered ? slice.color : `${slice.color}DD`}
              stroke="white"
              strokeWidth="2"
              onMouseEnter={() => setHoveredSlice(index)}
              onMouseLeave={() => setHoveredSlice(null)}
              style={{
                cursor: 'pointer',
                transition: 'fill 0.2s',
                transform: isHovered ? 'scale(1.05)' : 'scale(1)',
                transformOrigin: `${centerX}px ${centerY}px`
              }}
            />
          );
        })}
        
        {/* Center circle for donut effect */}
        <circle
          cx={centerX}
          cy={centerY}
          r={radius * 0.4}
          fill="white"
          stroke="#e0e0e0"
          strokeWidth="1"
        />
        
        {/* Hover info in center */}
        {hoveredSlice !== null && (
          <g>
            <text
              x={centerX}
              y={centerY - 5}
              textAnchor="middle"
              fontSize="14"
              fontWeight="bold"
              fill="#333"
            >
              {slices[hoveredSlice].percentage}%
            </text>
            <text
              x={centerX}
              y={centerY + 10}
              textAnchor="middle"
              fontSize="10"
              fill="#666"
            >
              {slices[hoveredSlice].label}
            </text>
          </g>
        )}
      </svg>
      
      {/* Legend */}
      <Box mt={2} display="flex" flexWrap="wrap" justifyContent="center">
        {slices.map((slice, index) => (
          <div key={index} className={classes.legendItem}>
            <div
              className={classes.legendColor}
              style={{ backgroundColor: slice.color }}
            />
            <Typography variant="caption">
              {slice.label} ({slice.percentage}%)
            </Typography>
          </div>
        ))}
      </Box>
    </div>
  );
};

// Modern Chart Wrapper Component
const ModernChart = ({ type, data, title, ...props }) => {
  const classes = useStyles();
  
  const renderChart = () => {
    switch (type) {
      case 'bar':
        return <SVGBarChart data={data} title={title} {...props} />;
      case 'line':
        return <SVGLineChart data={data} title={title} {...props} />;
      case 'pie':
        return <SVGPieChart data={data} title={title} {...props} />;
      default:
        return <Typography>Unsupported chart type: {type}</Typography>;
    }
  };
  
  return (
    <Card className={classes.chartCard}>
      <CardContent>
        {renderChart()}
      </CardContent>
    </Card>
  );
};

// Chart Grid Component for displaying multiple charts
const ChartGrid = ({ charts }) => {
  return (
    <Grid container spacing={3}>
      {charts.map((chart, index) => (
        <Grid item xs={12} md={6} lg={4} key={index}>
          <ModernChart {...chart} />
        </Grid>
      ))}
    </Grid>
  );
};

// Dashboard Chart Component with enhanced features
const DashboardChart = ({ data, title, type, height = 300, showLegend = true }) => {
  const classes = useStyles();
  
  return (
    <Card className={classes.chartCard}>
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h6" className={classes.chartTitle}>
            {title}
          </Typography>
          <Typography variant="caption" color="textSecondary">
            {type.toUpperCase()} CHART
          </Typography>
        </Box>
        
        <ModernChart
          type={type}
          data={data}
          height={height}
          showLegend={showLegend}
        />
      </CardContent>
    </Card>
  );
};

export {
  SVGBarChart,
  SVGLineChart,
  SVGPieChart,
  ModernChart,
  ChartGrid,
  DashboardChart
};

export default SVGBarChart;