import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import {
  Box,
  Typography,
  Container,
  Grid,
  Link,
  Divider,
  IconButton
} from '@material-ui/core';
import {
  GitHub as GitHubIcon,
  LinkedIn as LinkedInIcon,
  Twitter as TwitterIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon
} from '@material-ui/icons';

const useStyles = makeStyles((theme) => ({
  footer: {
    backgroundColor: theme.palette.grey[100],
    borderTop: `1px solid ${theme.palette.divider}`,
    marginTop: 'auto',
    paddingTop: theme.spacing(3),
    paddingBottom: theme.spacing(3),
  },
  footerContent: {
    maxWidth: '1200px',
    margin: '0 auto',
  },
  sectionTitle: {
    fontWeight: 600,
    marginBottom: theme.spacing(2),
    color: theme.palette.text.primary,
  },
  linkItem: {
    display: 'block',
    marginBottom: theme.spacing(1),
    color: theme.palette.text.secondary,
    textDecoration: 'none',
    '&:hover': {
      color: theme.palette.primary.main,
      textDecoration: 'none',
    },
  },
  socialIcons: {
    display: 'flex',
    gap: theme.spacing(1),
    marginTop: theme.spacing(1),
  },
  socialIcon: {
    color: theme.palette.text.secondary,
    '&:hover': {
      color: theme.palette.primary.main,
    },
  },
  copyright: {
    textAlign: 'center',
    marginTop: theme.spacing(3),
    paddingTop: theme.spacing(2),
    borderTop: `1px solid ${theme.palette.divider}`,
    color: theme.palette.text.secondary,
  },
  contactInfo: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: theme.spacing(1),
    color: theme.palette.text.secondary,
  },
  contactIcon: {
    marginRight: theme.spacing(1),
    fontSize: '1rem',
  },
}));

const Footer = () => {
  const classes = useStyles();

  return (
    <Box component="footer" className={classes.footer}>
      <Container className={classes.footerContent}>
        <Grid container spacing={4}>
          {/* 产品信息 */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" className={classes.sectionTitle}>
              API构建平台
            </Typography>
            <Typography variant="body2" color="textSecondary" paragraph>
              专业的API管理和数据集成平台，为开发者提供高效的API构建、管理和监控解决方案。
            </Typography>
            <div className={classes.socialIcons}>
              <IconButton className={classes.socialIcon} size="small">
                <GitHubIcon />
              </IconButton>
              <IconButton className={classes.socialIcon} size="small">
                <LinkedInIcon />
              </IconButton>
              <IconButton className={classes.socialIcon} size="small">
                <TwitterIcon />
              </IconButton>
            </div>
          </Grid>

          {/* 产品功能 */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" className={classes.sectionTitle}>
              产品功能
            </Typography>
            <Link href="/api-dashboard" className={classes.linkItem}>
              API管理
            </Link>
            <Link href="/dataset-dashboard" className={classes.linkItem}>
              数据集管理
            </Link>
            <Link href="/user-dashboard" className={classes.linkItem}>
              用户管理
            </Link>
            <Link href="/admin" className={classes.linkItem}>
              管理控制台
            </Link>
            <Link href="/lowcode" className={classes.linkItem}>
              低代码构建
            </Link>
          </Grid>

          {/* 帮助支持 */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" className={classes.sectionTitle}>
              帮助支持
            </Typography>
            <Link href="/help" className={classes.linkItem}>
              帮助中心
            </Link>
            <Link href="/docs" className={classes.linkItem}>
              开发文档
            </Link>
            <Link href="/api-docs" className={classes.linkItem}>
              API文档
            </Link>
            <Link href="/tutorials" className={classes.linkItem}>
              使用教程
            </Link>
            <Link href="/faq" className={classes.linkItem}>
              常见问题
            </Link>
          </Grid>

          {/* 联系我们 */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" className={classes.sectionTitle}>
              联系我们
            </Typography>
            <div className={classes.contactInfo}>
              <EmailIcon className={classes.contactIcon} />
              <Typography variant="body2">
                support@apibuilder.com
              </Typography>
            </div>
            <div className={classes.contactInfo}>
              <PhoneIcon className={classes.contactIcon} />
              <Typography variant="body2">
                400-123-4567
              </Typography>
            </div>
            <div className={classes.contactInfo}>
              <LocationIcon className={classes.contactIcon} />
              <Typography variant="body2">
                北京市朝阳区科技园区
              </Typography>
            </div>
          </Grid>
        </Grid>

        {/* 版权信息 */}
        <div className={classes.copyright}>
          <Typography variant="body2">
            © 2024 API构建平台. 保留所有权利. |
            <Link href="/privacy" color="inherit" style={{ marginLeft: 8, marginRight: 8 }}>
              隐私政策
            </Link>
            |
            <Link href="/terms" color="inherit" style={{ marginLeft: 8 }}>
              服务条款
            </Link>
          </Typography>
        </div>
      </Container>
    </Box>
  );
};

export default Footer;