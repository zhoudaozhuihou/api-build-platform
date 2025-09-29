import React, { createContext, useContext } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectLanguage, setLanguage } from '@api-build-example/state-management';

// 创建国际化上下文
const I18nContext = createContext(null);

// 基础翻译映射
const defaultTranslations = {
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

const I18nProvider = ({ children, translations = {} }) => {
  const dispatch = useDispatch();
  const currentLanguage = useSelector(selectLanguage);
  
  // 合并默认翻译和自定义翻译
  const mergedTranslations = {
    ...defaultTranslations,
    ...translations
  };
  
  // 翻译方法
  const translate = (key) => {
    if (mergedTranslations[key] && mergedTranslations[key][currentLanguage]) {
      return mergedTranslations[key][currentLanguage];
    }
    // 如果没有找到翻译，返回key的最后一部分作为默认值
    const parts = key.split('.');
    return parts[parts.length - 1];
  };
  
  // 切换语言
  const changeLanguage = (lang) => {
    dispatch(setLanguage(lang));
  };
  
  // 上下文值
  const contextValue = {
    translate,
    changeLanguage,
    currentLanguage,
    LOCALES: {
      CHINESE: 'zh',
      ENGLISH: 'en'
    },
    translations: mergedTranslations
  };
  
  return (
    <I18nContext.Provider value={contextValue}>
      {children}
    </I18nContext.Provider>
  );
};

// 自定义hook用于使用国际化上下文
export const useI18nContext = () => {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18nContext must be used within an I18nProvider');
  }
  return context;
};

export default I18nProvider;