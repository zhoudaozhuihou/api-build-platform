import axios from 'axios';
import { modeConfig, debugUtils } from '@api-build-example/config-utils/modeConfig';

// 在开发模式下打印配置信息
if (modeConfig.isDev) {
  modeConfig.logConfig();
  debugUtils.validateConfig();
}

// 环境配置
const config = {
  // 从模式配置中获取模式
  mode: modeConfig.currentMode,
  mockBaseURL: modeConfig.mockServerUrl,
  apiBaseURL: modeConfig.realApiUrl,
  timeout: 10000,
};

// 创建axios实例
const httpClient = axios.create({
  baseURL: modeConfig.apiBaseUrl,
  timeout: config.timeout,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 请求拦截器
httpClient.interceptors.request.use(
  (config) => {
    // 添加认证token
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // 添加请求ID用于追踪
    config.headers['X-Request-ID'] = generateRequestId();

    // 日志记录
    console.log(`[HTTP Request] ${config.method?.toUpperCase()} ${config.url}`, {
      mode: process.env.REACT_APP_API_MODE || 'mock',
      baseURL: config.baseURL,
      data: config.data,
    });

    return config;
  },
  (error) => {
    console.error('[HTTP Request Error]', error);
    return Promise.reject(error);
  }
);

// 响应拦截器
httpClient.interceptors.response.use(
  (response) => {
    // 日志记录
    console.log(`[HTTP Response] ${response.status} ${response.config.url}`, {
      data: response.data,
      headers: response.headers,
    });

    return response;
  },
  (error) => {
    console.error('[HTTP Response Error]', {
      status: error.response?.status,
      statusText: error.response?.statusText,
      url: error.config?.url,
      data: error.response?.data,
    });

    // 处理认证错误
    if (error.response?.status === 401) {
      // 清除本地存储的token
      localStorage.removeItem('authToken');
      // 可以触发重新登录逻辑
      window.dispatchEvent(new CustomEvent('auth:logout'));
    }

    // 处理网络错误
    if (!error.response) {
      error.message = '网络连接错误，请检查网络设置';
    }

    return Promise.reject(error);
  }
);

// 生成请求ID
function generateRequestId() {
  return `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

// API方法封装
export const api = {
  // GET请求
  get: (url, config = {}) => httpClient.get(url, config),
  
  // POST请求
  post: (url, data = {}, config = {}) => httpClient.post(url, data, config),
  
  // PUT请求
  put: (url, data = {}, config = {}) => httpClient.put(url, data, config),
  
  // DELETE请求
  delete: (url, config = {}) => httpClient.delete(url, config),
  
  // PATCH请求
  patch: (url, data = {}, config = {}) => httpClient.patch(url, data, config),
};

// 切换API模式的方法
export const switchApiMode = (mode) => {
  if (mode === 'mock' || mode === 'api') {
    const newBaseURL = mode === 'mock' ? config.mockBaseURL : config.apiBaseURL;
    httpClient.defaults.baseURL = newBaseURL;
    
    // 更新环境变量（如果支持）
    if (typeof process !== 'undefined' && process.env) {
      process.env.REACT_APP_API_MODE = mode;
    }
    
    console.log(`🔄 API模式切换到: ${mode}`);
    console.log(`🌐 基础URL更新为: ${newBaseURL}`);
    return true;
  }
  
  console.error('[API Mode] Invalid mode:', mode);
  return false;
};

// 获取当前API模式
export const getCurrentApiMode = () => {
  return process.env.REACT_APP_API_MODE || 'mock';
};

// 健康检查
export const healthCheck = async () => {
  try {
    const response = await httpClient.get('/health');
    return {
      status: 'ok',
      mode: getCurrentApiMode(),
      baseURL: httpClient.defaults.baseURL,
      timestamp: new Date().toISOString(),
      serverResponse: response.data,
    };
  } catch (error) {
    return {
      status: 'error',
      mode: getCurrentApiMode(),
      baseURL: httpClient.defaults.baseURL,
      timestamp: new Date().toISOString(),
      error: error.message,
    };
  }
};

export default httpClient;