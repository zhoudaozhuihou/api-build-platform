import React, { useRef } from 'react';
import { 
  Container, 
  Typography, 
  TextField, 
  InputAdornment,
  Card, 
  CardContent, 
  Grid,
  Button,
  Box,
  Paper,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  Chip
} from '@material-ui/core';
import { Search as SearchIcon } from '@material-ui/icons';
import useHomePage from '../hooks/useHomePage';
import {
    ImportExport as ApiIcon,
    Code as CodeIcon,
    Category as CategoryIcon,
    ArrowForward as ArrowIcon,
    CheckCircle as CheckCircleIcon,
    Layers as LayersIcon,
    Check as CheckIcon
  } from '@material-ui/icons';
import {
  makeStyles,
} from '@material-ui/core';

/**
 * Configurable HomePage component
 * @param {Object} props - The component props
 * @param {string} [props.title] - The main title
 * @param {string} [props.subtitle] - The subtitle
 * @param {string} [props.searchPlaceholder] - Placeholder text for search input
 * @param {string} [props.searchButtonText] - Text for search button
 * @param {string} [props.searchRedirectPath] - Path to redirect when search is submitted
 * @param {string} [props.cardButtonText] - Text for feature card buttons
 * @param {Array} [props.features] - Features to display in cards
 * @param {string} [props.heroBackgroundImage] - Background image for hero section
 * @param {string} [props.heroHeight] - Height of hero section
 * @param {number} [props.heroMinHeight] - Minimum height of hero section
 * @param {number} [props.heroOverlayOpacity] - Opacity of the hero section overlay
 * @param {boolean} [props.showHeroPattern] - Whether to show a pattern overlay on hero section
 * @param {boolean} [props.showWorkflow] - Whether to show the workflow section
 */
const HomePageComponent = (props) => {
  // Default feature cards if none provided
  const defaultFeatures = [
    {
      title: 'API 目录',
      description: '浏览和管理所有API，分类查询并快速找到您需要的服务接口。',
      icon: <ApiIcon />,
      path: '/catalog'
    },
    {
      title: '低代码构建',
      description: '通过简单的可视化界面快速构建API，无需编写复杂代码。',
      icon: <CodeIcon />,
      path: '/lowcode'
    },
    {
      title: '分类管理',
      description: '对API进行分类管理，创建有组织的目录结构以便于维护和查找。',
      icon: <CategoryIcon />,
      path: '/category-demo'
    }
  ];

  // 工作流步骤
  const workflowSteps = [
    {
      label: '数据集接入',
      description: '通过数据集管理接收来自其他平台的数据集或直接上传您的数据集',
      path: '/datasets'
    },
    {
      label: '低代码构建API',
      description: '使用低代码构建器基于数据集快速创建API，无需深入了解技术细节',
      path: '/lowcode'
    },
    {
      label: '审核与发布',
      description: '通过审核中心处理API申请，审核通过后自动发布API并关联数据集',
      path: '/review'
    },
    {
      label: '订阅管理',
      description: '在订单中心管理API订阅请求，为团队分配API访问权限并绑定service account',
      path: '/orders'
    },
    {
      label: '监控与分析',
      description: '通过分析中心监控API使用情况、性能指标和调用统计',
      path: '/analytics'
    }
  ];

  // Use the hook with either provided props or defaults
  const {
    styles,
    searchTerm,
    features,
    title,
    subtitle,
    searchPlaceholder,
    searchButtonText,
    cardButtonText,
    showWorkflow,
    handleSearchChange,
    handleSearchSubmit,
    navigateToFeature
  } = useHomePage({
    ...props,
    features: props.features || defaultFeatures
  });

  const heroTitleRef = useRef(null);
  const heroSubtitleRef = useRef(null);
  const searchContainerRef = useRef(null);

  return (
    <Box sx={{ overflow: 'hidden' }}>
      {/* Hero Section with Background and Search */}
      <Box className={styles.hero}>
        <Container className={styles.heroContent}>
          <Box ref={heroTitleRef} className={styles.fadeInTitle}>
            <Typography variant="h2" component="h1" className={styles.heroTitle}>
              {title}
            </Typography>
          </Box>
          <Box ref={heroSubtitleRef} className={styles.fadeInSubtitle}>
            <Typography variant="h5" component="h2" className={styles.heroSubtitle}>
              {subtitle}
            </Typography>
          </Box>
          
          <Box className={`${styles.searchContainer} ${styles.zoomIn}`}>
            <form onSubmit={handleSearchSubmit}>
              <Paper component="div" className={styles.searchField} elevation={3}>
                <InputAdornment position="start">
                  <SearchIcon color="action" />
                </InputAdornment>
                <TextField
                  fullWidth
                  placeholder={searchPlaceholder}
                  value={searchTerm}
                  onChange={handleSearchChange}
                  InputProps={{ disableUnderline: true }}
                />
                <Button 
                  variant="contained" 
                  color="primary" 
                  type="submit"
                  disableElevation
                  className={styles.searchButton}
                >
                  {searchButtonText}
                </Button>
              </Paper>
            </form>
          </Box>
        </Container>
      </Box>

      {/* Feature Cards Section */}
      <Box className={styles.featureSection}>
        <Container className={styles.featureSectionInner}>
          <Typography variant="h4" component="h3" className={styles.sectionTitle}>
            核心功能
          </Typography>
          
          <Grid container spacing={4} className={styles.featureGrid}>
            {features.map((feature, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Card 
                  className={`${styles.card} ${feature.primary ? styles.primaryCard : ''} ${styles.cardZoomIn}`}
                  elevation={feature.primary ? 4 : 2}
                  onClick={() => navigateToFeature(feature.path)}
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <CardContent>
                    <Box display="flex" alignItems="center" mb={2}>
                      {React.cloneElement(feature.icon, { 
                        className: styles.cardIcon,
                      })}
                      <Typography variant="h6" component="h4" className={styles.cardTitle}>
                        {feature.title}
                      </Typography>
                    </Box>
                    <Typography variant="body2" className={styles.cardDescription}>
                      {feature.description}
                    </Typography>
                    <Box mt={2} display="flex" justifyContent="flex-end">
                      <Button 
                        variant="text" 
                        color="primary" 
                        endIcon={<ArrowIcon />}
                        className={styles.cardButton}
                      >
                        {cardButtonText}
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Workflow Section */}
      {showWorkflow && (
        <Box className={styles.workflowSection} mt={6} mb={6}>
          <Container>
            <Typography variant="h4" component="h3" className={styles.sectionTitle} gutterBottom>
              平台工作流程
            </Typography>
            <Typography variant="subtitle1" component="p" align="center" mb={4} 
              style={{ maxWidth: 800, margin: '0 auto 32px' }}>
              从数据集接入到API创建、审核、发布和订阅的全流程管理
            </Typography>
            
            <Paper elevation={0} style={{ background: 'rgba(25, 118, 210, 0.03)', padding: 32, borderRadius: 8, overflow: 'hidden' }}>
              {/* 工作流装饰元素 */}
              <div style={{ position: 'absolute', top: 0, right: 0, width: '40%', height: '100%', opacity: 0.05, backgroundImage: `url("data:image/svg+xml,%3Csvg width=\"100\" height=\"100\" viewBox=\"0 0 100 100\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cpath d=\"M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.343 3 3 3zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z" fill=\"%231976d2\" fill-opacity=\"0.4\" fill-rule=\"evenodd\"/%3E%3C/svg%3E")`, backgroundSize: '100px 100px' }} />
              
              <Stepper orientation="vertical">
                {workflowSteps.map((step, index) => (
                  <Step key={index} active={true}>
                    <StepLabel
                      StepIconComponent={() => (
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          width: 36,
                          height: 36,
                          borderRadius: '50%',
                          background: 'linear-gradient(45deg, #1976d2 0%, #42a5f5 100%)',
                          color: 'white',
                          fontWeight: 'bold',
                          fontSize: '1rem',
                          boxShadow: '0 2px 8px rgba(25, 118, 210, 0.3)'
                        }}>
                          {index + 1}
                        </div>
                      )}
                    >
                      <Typography variant="h6" style={{ color: '#1976d2', fontWeight: 600 }}>{step.label}</Typography>
                    </StepLabel>
                    <StepContent>
                      <Typography style={{ lineHeight: 1.6, color: '#333' }}>{step.description}</Typography>
                      <Box mt={2}>
                        <Button 
                          variant="outlined" 
                          size="small" 
                          color="primary"
                          onClick={() => navigateToFeature(step.path)}
                          style={{ 
                            borderColor: '#1976d2',
                            color: '#1976d2',
                            borderRadius: 20,
                            padding: '4px 16px',
                            textTransform: 'none',
                            transition: 'all 0.3s ease',
                            '&:hover': {
                              borderColor: '#42a5f5',
                              backgroundColor: 'rgba(25, 118, 210, 0.05)',
                            }
                          }}
                        >
                          <CheckIcon size={16} style={{ marginRight: 8 }} />前往{step.label}
                        </Button>
                      </Box>
                    </StepContent>
                  </Step>
                ))}
              </Stepper>
            </Paper>
          </Container>
        </Box>
      )}
    </Box>
  );
};

export default HomePageComponent;