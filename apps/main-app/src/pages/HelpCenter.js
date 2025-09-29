import React, { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Paper,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  Button,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Card,
  CardContent,
  Grid
} from '@material-ui/core';
import {
  ExpandMore as ExpandMoreIcon,
  ArrowForward as ArrowIcon,
  Help as HelpIcon,
  Storage as DatasetIcon,
  Code as CodeIcon,
  CheckCircle as ReviewIcon,
  Assignment as OrderIcon,
  BarChart as AnalyticsIcon
} from '@material-ui/icons';
import { makeStyles } from '@material-ui/core/styles';
import { useHistory } from 'react-router-dom';

const useStyles = makeStyles((theme) => ({
  root: {
    padding: theme.spacing(3),
    minHeight: '100vh',
    backgroundColor: theme.palette.background.default
  },
  header: {
    marginBottom: theme.spacing(4),
    textAlign: 'center'
  },
  title: {
    color: theme.palette.primary.main,
    fontWeight: 600,
    marginBottom: theme.spacing(2)
  },
  subtitle: {
    color: theme.palette.text.secondary,
    fontSize: '1.1rem'
  },
  section: {
    marginBottom: theme.spacing(4)
  },
  workflowPaper: {
    padding: theme.spacing(3),
    marginBottom: theme.spacing(3)
  },
  stepperRoot: {
    backgroundColor: 'transparent'
  },
  stepContent: {
    borderLeft: `2px solid ${theme.palette.primary.light}`,
    marginLeft: theme.spacing(2),
    paddingLeft: theme.spacing(2)
  },
  stepDescription: {
    marginTop: theme.spacing(1),
    color: theme.palette.text.secondary
  },
  stepButton: {
    marginTop: theme.spacing(1),
    textTransform: 'none'
  },
  accordion: {
    marginBottom: theme.spacing(2),
    '&:before': {
      display: 'none'
    }
  },
  accordionSummary: {
    backgroundColor: theme.palette.grey[50],
    '&.Mui-expanded': {
      backgroundColor: theme.palette.primary.light + '20'
    }
  },
  faqCard: {
    height: '100%',
    transition: 'transform 0.2s ease-in-out',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: theme.shadows[4]
    }
  },
  iconWrapper: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: theme.spacing(1)
  },
  stepIcon: {
    marginRight: theme.spacing(1),
    color: theme.palette.primary.main
  }
}));

const HelpCenter = () => {
  const classes = useStyles();
  const history = useHistory();
  const [activeStep, setActiveStep] = useState(-1);

  // 平台工作流程步骤（从首页复制）
  const workflowSteps = [
    {
      label: '数据集接入',
      description: '通过数据集管理接收来自其他平台的数据集或直接上传您的数据集',
      path: '/datasets',
      icon: <DatasetIcon className={classes.stepIcon} />
    },
    {
      label: '低代码构建API',
      description: '使用低代码构建器基于数据集快速创建API，无需深入了解技术细节',
      path: '/lowcode',
      icon: <CodeIcon className={classes.stepIcon} />
    },
    {
      label: '审核与发布',
      description: '通过审核中心处理API申请，审核通过后自动发布API并关联数据集',
      path: '/review',
      icon: <ReviewIcon className={classes.stepIcon} />
    },
    {
      label: '订阅管理',
      description: '在订单中心管理API订阅请求，为团队分配API访问权限并绑定service account',
      path: '/orders',
      icon: <OrderIcon className={classes.stepIcon} />
    },
    {
      label: '监控与分析',
      description: '通过分析中心监控API使用情况、性能指标和调用统计',
      path: '/analytics',
      icon: <AnalyticsIcon className={classes.stepIcon} />
    }
  ];

  // 常见问题
  const faqs = [
    {
      question: '如何开始使用平台？',
      answer: '首先需要上传或接入数据集，然后使用低代码构建器创建API，经过审核后即可发布使用。'
    },
    {
      question: '支持哪些数据格式？',
      answer: '平台支持CSV、JSON、XML等多种常见数据格式，也支持数据库连接和API接入。'
    },
    {
      question: '如何管理API权限？',
      answer: '通过订单中心可以管理API的订阅权限，为不同团队分配相应的访问权限。'
    },
    {
      question: '如何监控API使用情况？',
      answer: '分析中心提供详细的API调用统计、性能监控和使用趋势分析。'
    }
  ];

  // 快速入门指南
  const quickStartGuides = [
    {
      title: '新手入门',
      description: '了解平台基本概念和操作流程',
      items: ['注册登录', '数据集上传', '创建第一个API', '测试API']
    },
    {
      title: '高级功能',
      description: '掌握平台的高级特性和最佳实践',
      items: ['数据转换', '复杂查询', '批量操作', '性能优化']
    },
    {
      title: '管理指南',
      description: '团队管理和权限配置相关内容',
      items: ['用户管理', '权限配置', '审核流程', '监控告警']
    }
  ];

  const handleStepClick = (step) => {
    setActiveStep(activeStep === step ? -1 : step);
  };

  const navigateToPath = (path) => {
    history.push(path);
  };

  return (
    <Container maxWidth="lg" className={classes.root}>
      {/* 页面头部 */}
      <Box className={classes.header}>
        <Typography variant="h3" component="h1" className={classes.title}>
          <HelpIcon style={{ marginRight: 16, verticalAlign: 'middle' }} />
          帮助中心
        </Typography>
        <Typography variant="body1" className={classes.subtitle}>
          了解平台功能，快速上手使用
        </Typography>
      </Box>

      {/* 平台工作流程 */}
      <Box className={classes.section}>
        <Paper className={classes.workflowPaper}>
          <Typography variant="h4" component="h2" gutterBottom color="primary">
            平台工作流程
          </Typography>
          <Typography variant="body1" color="textSecondary" paragraph>
            按照以下步骤，您可以快速完成从数据接入到API发布的完整流程
          </Typography>
          
          <Stepper 
            activeStep={activeStep} 
            orientation="vertical" 
            className={classes.stepperRoot}
          >
            {workflowSteps.map((step, index) => (
              <Step key={step.label}>
                <StepLabel 
                  onClick={() => handleStepClick(index)}
                  style={{ cursor: 'pointer' }}
                >
                  <Box className={classes.iconWrapper}>
                    {step.icon}
                    <Typography variant="h6">{step.label}</Typography>
                  </Box>
                </StepLabel>
                <StepContent className={classes.stepContent}>
                  <Typography className={classes.stepDescription}>
                    {step.description}
                  </Typography>
                  <Button
                    variant="contained"
                    color="primary"
                    size="small"
                    className={classes.stepButton}
                    endIcon={<ArrowIcon />}
                    onClick={() => navigateToPath(step.path)}
                  >
                    前往{step.label}
                  </Button>
                </StepContent>
              </Step>
            ))}
          </Stepper>
        </Paper>
      </Box>

      {/* 快速入门指南 */}
      <Box className={classes.section}>
        <Typography variant="h4" component="h2" gutterBottom color="primary">
          快速入门指南
        </Typography>
        <Grid container spacing={3}>
          {quickStartGuides.map((guide, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card className={classes.faqCard}>
                <CardContent>
                  <Typography variant="h6" component="h3" gutterBottom>
                    {guide.title}
                  </Typography>
                  <Typography variant="body2" color="textSecondary" paragraph>
                    {guide.description}
                  </Typography>
                  <List dense>
                    {guide.items.map((item, itemIndex) => (
                      <ListItem key={itemIndex}>
                        <ListItemIcon>
                          <ArrowIcon color="primary" fontSize="small" />
                        </ListItemIcon>
                        <ListItemText primary={item} />
                      </ListItem>
                    ))}
                  </List>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* 常见问题 */}
      <Box className={classes.section}>
        <Typography variant="h4" component="h2" gutterBottom color="primary">
          常见问题
        </Typography>
        {faqs.map((faq, index) => (
          <Accordion key={index} className={classes.accordion}>
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              className={classes.accordionSummary}
            >
              <Typography variant="h6">{faq.question}</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography variant="body1">{faq.answer}</Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Box>

      {/* 联系支持 */}
      <Box className={classes.section}>
        <Paper className={classes.workflowPaper}>
          <Typography variant="h4" component="h2" gutterBottom color="primary">
            需要更多帮助？
          </Typography>
          <Typography variant="body1" color="textSecondary" paragraph>
            如果您在使用过程中遇到问题，或需要更详细的技术支持，请联系我们的技术团队。
          </Typography>
          <Button
            variant="outlined"
            color="primary"
            size="large"
            onClick={() => window.open('mailto:support@example.com')}
          >
            联系技术支持
          </Button>
        </Paper>
      </Box>
    </Container>
  );
};

export default HelpCenter;