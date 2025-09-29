import React from 'react';
import HomePageComponent from '@/components/HomePageComponent';
import useI18n from '../hooks/useI18n';
import { 
  ImportExport as ApiIcon,
  Code as CodeIcon,
  Storage as DatasetIcon,
  CheckCircle as ReviewIcon,
  Assignment as OrderIcon,
  Timeline as AnalyticsIcon,
  Add as CreateIcon
} from '@material-ui/icons';

const HomePage = () => {
  const { translate } = useI18n();
  
  // 定义核心功能特性
  const features = [
    {
      title: translate('home.features.apiCatalog.title'),
      description: translate('home.features.apiCatalog.description'),
      icon: <ApiIcon />,
      path: '/catalog',
      primary: true
    },
    {
      title: translate('home.features.createApi.title'),
      description: translate('home.features.createApi.description'),
      icon: <CreateIcon />,
      path: '/lowcode',
      primary: true
    },
    {
      title: translate('home.features.datasets.title'),
      description: translate('home.features.datasets.description'),
      icon: <DatasetIcon />,
      path: '/datasets',
      primary: true
    },
    {
      title: translate('home.features.review.title'),
      description: translate('home.features.review.description'),
      icon: <ReviewIcon />,
      path: '/review'
    },
    {
      title: translate('home.features.orders.title'),
      description: translate('home.features.orders.description'),
      icon: <OrderIcon />,
      path: '/orders'
    },
    {
      title: translate('home.features.analytics.title'),
      description: translate('home.features.analytics.description'),
      icon: <AnalyticsIcon />,
      path: '/analytics'
    },
  ];

  // 标准首页配置
  return (
    <HomePageComponent 
      title={translate('home.title')}
      subtitle={translate('home.subtitle')}
      searchPlaceholder={translate('home.searchPlaceholder')}
      searchButtonText={translate('home.searchButton')}
      searchRedirectPath="/catalog"
      cardButtonText={translate('home.cardButton')}
      features={features}
      heroBackgroundImage="linear-gradient(150deg, #1976d2 0%, #42a5f5 75%, #80d8ff 100%)"
      heroHeight="50vh"
      heroMinHeight={400}
      heroOverlayOpacity={0.4}
      showHeroPattern={true}
      showWorkflow={false}
    />
  );
};

export default HomePage;