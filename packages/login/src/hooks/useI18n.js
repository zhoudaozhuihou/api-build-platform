import { useSelector, useDispatch } from 'react-redux';
import { selectLanguage, setLanguage } from '@api-build-example/state-management';

const useI18n = () => {
  const dispatch = useDispatch();
  const currentLanguage = useSelector(selectLanguage);
  
  // 基础翻译映射
  const translations = {
    'login.title': {
      'zh': '登录管理平台',
      'en': 'Sign In'
    },
    'login.username': {
      'zh': '用户名',
      'en': 'Username'
    },
    'login.password': {
      'zh': '密码',
      'en': 'Password'
    },
    'login.forgotPassword': {
      'zh': '忘记密码？',
      'en': 'Forgot password?'
    },
    'login.signIn': {
      'zh': '登录',
      'en': 'Sign In'
    },
    'login.loggingIn': {
      'zh': '登录中...',
      'en': 'Signing in...'
    },
    'login.or': {
      'zh': '或',
      'en': 'or'
    },
    'login.ssoSignIn': {
      'zh': '单点登录',
      'en': 'SSO Sign In'
    },
    'login.noAccount': {
      'zh': '没有账号？',
      'en': "Don't have an account?"
    },
    'login.contactAdmin': {
      'zh': '联系管理员',
      'en': 'Contact Admin'
    },
    'login.error': {
      'zh': '用户名或密码错误，请重试',
      'en': 'Invalid username or password, please try again'
    }
  };
  
  // 翻译方法
  const translate = (key) => {
    if (translations[key] && translations[key][currentLanguage]) {
      return translations[key][currentLanguage];
    }
    // 如果没有找到翻译，返回key的最后一部分作为默认值
    const parts = key.split('.');
    return parts[parts.length - 1];
  };
  
  // 切换语言
  const changeLanguage = (lang) => {
    dispatch(setLanguage(lang));
  };
  
  return {
    translate,
    changeLanguage,
    currentLanguage,
    LOCALES: {
      CHINESE: 'zh',
      ENGLISH: 'en'
    }
  };
};

export default useI18n;