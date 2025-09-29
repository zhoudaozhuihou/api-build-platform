// 模式配置工具

// 获取当前API模式
export const getApiMode = () => {
  // 优先从环境变量获取
  if (typeof window !== 'undefined') {
    // 浏览器环境
    return window.__API_MODE__ || import.meta.env.REACT_APP_API_MODE || 'mock';
  } else {
    // Node.js环境
    return process.env.REACT_APP_API_MODE || 'mock';
  }
};

// 检查是否为开发模式
export const isDevelopment = () => {
  if (typeof window !== 'undefined') {
    return window.__DEV__ || import.meta.env.DEV || false;
  } else {
    return process.env.NODE_ENV === 'development';
  }
};

// 检查是否为Mock模式
export const isMockMode = () => {
  return getApiMode() === 'mock';
};

// 检查是否为API模式
export const isApiMode = () => {
  return getApiMode() === 'api';
};

// 获取API基础URL
export const getApiBaseUrl = () => {
  const mode = getApiMode();
  
  if (mode === 'mock') {
    return import.meta.env.VITE_MOCK_API_URL || 'http://localhost:3002';
  } else {
    return import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';
  }
};

// 获取Mock服务器URL
export const getMockServerUrl = () => {
  return import.meta.env.VITE_MOCK_API_URL || 'http://localhost:3002';
};

// 获取真实API服务器URL
export const getRealApiUrl = () => {
  return import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';
};

// 模式配置对象
export const modeConfig = {
  // 当前模式
  get currentMode() {
    return getApiMode();
  },
  
  // 是否为Mock模式
  get isMock() {
    return isMockMode();
  },
  
  // 是否为API模式
  get isApi() {
    return isApiMode();
  },
  
  // 是否为开发模式
  get isDev() {
    return isDevelopment();
  },
  
  // API基础URL
  get apiBaseUrl() {
    return getApiBaseUrl();
  },
  
  // Mock服务器URL
  get mockServerUrl() {
    return getMockServerUrl();
  },
  
  // 真实API服务器URL
  get realApiUrl() {
    return getRealApiUrl();
  },
  
  // 获取完整的API端点URL
  getEndpointUrl(endpoint) {
    const baseUrl = this.apiBaseUrl;
    const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
    return `${baseUrl}${cleanEndpoint}`;
  },
  
  // 获取配置信息
  getConfig() {
    return {
      mode: this.currentMode,
      isMock: this.isMock,
      isApi: this.isApi,
      isDev: this.isDev,
      apiBaseUrl: this.apiBaseUrl,
      mockServerUrl: this.mockServerUrl,
      realApiUrl: this.realApiUrl,
      timestamp: new Date().toISOString()
    };
  },
  
  // 打印配置信息
  logConfig() {
    const config = this.getConfig();
    console.group('🔧 应用配置信息');
    console.log('📡 API模式:', config.mode);
    console.log('🌐 API基础URL:', config.apiBaseUrl);
    console.log('🔧 开发模式:', config.isDev);
    console.log('📊 Mock模式:', config.isMock);
    console.log('🚀 API模式:', config.isApi);
    console.log('⏰ 配置时间:', config.timestamp);
    console.groupEnd();
    return config;
  }
};

// 环境变量配置
export const envConfig = {
  // 获取所有环境变量
  getAll() {
    if (typeof window !== 'undefined') {
      // 浏览器环境
      return {
        ...import.meta.env,
        __API_MODE__: window.__API_MODE__,
        __DEV__: window.__DEV__
      };
    } else {
      // Node.js环境
      return process.env;
    }
  },
  
  // 获取指定前缀的环境变量
  getByPrefix(prefix) {
    const allEnv = this.getAll();
    const filteredEnv = {};
    
    Object.keys(allEnv).forEach(key => {
      if (key.startsWith(prefix)) {
        filteredEnv[key] = allEnv[key];
      }
    });
    
    return filteredEnv;
  },
  
  // 获取Vite环境变量
  getViteEnv() {
    return this.getByPrefix('VITE_');
  },
  
  // 获取React环境变量
  getReactEnv() {
    return this.getByPrefix('REACT_APP_');
  },
  
  // 获取应用相关的环境变量
  getAppEnv() {
    return {
      ...this.getViteEnv(),
      ...this.getReactEnv()
    };
  }
};

// 功能开关配置
export const featureFlags = {
  // 获取功能开关状态
  isEnabled(flagName) {
    const envKey = `VITE_FEATURE_${flagName.toUpperCase()}`;
    const envValue = import.meta.env[envKey];
    
    if (envValue === undefined) {
      return false;
    }
    
    return envValue === 'true' || envValue === '1' || envValue === 'enabled';
  },
  
  // 批量检查功能开关
  checkFlags(flagNames) {
    const result = {};
    flagNames.forEach(flagName => {
      result[flagName] = this.isEnabled(flagName);
    });
    return result;
  },
  
  // 获取所有功能开关
  getAllFlags() {
    const allEnv = envConfig.getAll();
    const flags = {};
    
    Object.keys(allEnv).forEach(key => {
      if (key.startsWith('VITE_FEATURE_')) {
        const flagName = key.replace('VITE_FEATURE_', '').toLowerCase();
        flags[flagName] = this.isEnabled(flagName);
      }
    });
    
    return flags;
  }
};

// 调试工具
export const debugUtils = {
  // 打印所有配置
  logAllConfig() {
    console.group('🔍 完整配置信息');
    
    console.group('📡 模式配置');
    modeConfig.logConfig();
    console.groupEnd();
    
    console.group('🌍 环境变量');
    console.log('Vite环境变量:', envConfig.getViteEnv());
    console.log('React环境变量:', envConfig.getReactEnv());
    console.groupEnd();
    
    console.group('🚩 功能开关');
    console.log('所有功能开关:', featureFlags.getAllFlags());
    console.groupEnd();
    
    console.groupEnd();
  },
  
  // 检查配置是否正确
  validateConfig() {
    const issues = [];
    
    // 检查API模式
    const apiMode = getApiMode();
    if (!['mock', 'api'].includes(apiMode)) {
      issues.push(`无效的API模式: ${apiMode}`);
    }
    
    // 检查API URL
    const apiUrl = getApiBaseUrl();
    if (!apiUrl || !apiUrl.startsWith('http')) {
      issues.push(`无效的API URL: ${apiUrl}`);
    }
    
    // 检查Mock模式下的Mock服务器URL
    if (isMockMode()) {
      const mockUrl = getMockServerUrl();
      if (!mockUrl || !mockUrl.startsWith('http')) {
        issues.push(`Mock模式下无效的Mock服务器URL: ${mockUrl}`);
      }
    }
    
    if (issues.length > 0) {
      console.group('⚠️ 配置问题');
      issues.forEach(issue => console.warn(issue));
      console.groupEnd();
      return false;
    } else {
      console.log('✅ 配置验证通过');
      return true;
    }
  }
};

// 导出默认配置对象
export default modeConfig;