import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { httpClient as api } from '@api-build-example/config-utils';

// 异步thunk - 用户登录
export const login = createAsyncThunk(
  'authBackend/login',
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await api.post('/auth/login', credentials);
      const { token, user } = response.data;
      
      // 存储token到localStorage
      localStorage.setItem('authToken', token);
      localStorage.setItem('user', JSON.stringify(user));
      
      return { token, user };
    } catch (error) {
      return rejectWithValue({
        message: error.message,
        status: error.response?.status,
        data: error.response?.data,
      });
    }
  }
);

// 异步thunk - 用户登出
export const logout = createAsyncThunk(
  'authBackend/logout',
  async (_, { rejectWithValue }) => {
    try {
      // 调用后端登出接口（如果有）
      await api.post('/auth/logout');
      
      // 清除本地存储
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
      
      return true;
    } catch (error) {
      // 即使后端登出失败，也要清除本地存储
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
      
      return rejectWithValue({
        message: error.message,
        status: error.response?.status,
        data: error.response?.data,
      });
    }
  }
);

// 异步thunk - 刷新token
export const refreshToken = createAsyncThunk(
  'authBackend/refreshToken',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.post('/auth/refresh');
      const { token, user } = response.data;
      
      // 更新本地存储
      localStorage.setItem('authToken', token);
      if (user) {
        localStorage.setItem('user', JSON.stringify(user));
      }
      
      return { token, user };
    } catch (error) {
      // token刷新失败，清除本地存储
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
      
      return rejectWithValue({
        message: error.message,
        status: error.response?.status,
        data: error.response?.data,
      });
    }
  }
);

// 异步thunk - 获取用户信息
export const fetchUserProfile = createAsyncThunk(
  'authBackend/fetchUserProfile',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/auth/profile');
      const user = response.data;
      
      // 更新本地存储
      localStorage.setItem('user', JSON.stringify(user));
      
      return user;
    } catch (error) {
      return rejectWithValue({
        message: error.message,
        status: error.response?.status,
        data: error.response?.data,
      });
    }
  }
);

// 异步thunk - 更新用户信息
export const updateUserProfile = createAsyncThunk(
  'authBackend/updateUserProfile',
  async (userData, { rejectWithValue }) => {
    try {
      const response = await api.put('/auth/profile', userData);
      const user = response.data;
      
      // 更新本地存储
      localStorage.setItem('user', JSON.stringify(user));
      
      return user;
    } catch (error) {
      return rejectWithValue({
        message: error.message,
        status: error.response?.status,
        data: error.response?.data,
      });
    }
  }
);

// 异步thunk - 修改密码
export const changePassword = createAsyncThunk(
  'authBackend/changePassword',
  async (passwordData, { rejectWithValue }) => {
    try {
      const response = await api.post('/auth/change-password', passwordData);
      return response.data;
    } catch (error) {
      return rejectWithValue({
        message: error.message,
        status: error.response?.status,
        data: error.response?.data,
      });
    }
  }
);

// 异步thunk - 验证token
export const validateToken = createAsyncThunk(
  'authBackend/validateToken',
  async (_, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('authToken');
      if (!token) {
        throw new Error('No token found');
      }
      
      const response = await api.get('/auth/validate');
      return response.data;
    } catch (error) {
      // token验证失败，清除本地存储
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
      
      return rejectWithValue({
        message: error.message,
        status: error.response?.status,
        data: error.response?.data,
      });
    }
  }
);

// 从localStorage恢复用户状态
const getInitialAuthState = () => {
  try {
    const token = localStorage.getItem('authToken');
    const userStr = localStorage.getItem('user');
    const user = userStr ? JSON.parse(userStr) : null;
    
    return {
      isAuthenticated: !!token,
      token,
      user,
    };
  } catch (error) {
    // 如果localStorage数据损坏，清除并返回默认状态
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    return {
      isAuthenticated: false,
      token: null,
      user: null,
    };
  }
};

const initialState = {
  // 认证状态
  ...getInitialAuthState(),
  
  // 加载状态
  loading: {
    login: false,
    logout: false,
    refresh: false,
    profile: false,
    update: false,
    changePassword: false,
    validate: false,
  },
  
  // 错误状态
  error: {
    login: null,
    logout: null,
    refresh: null,
    profile: null,
    update: null,
    changePassword: null,
    validate: null,
  },
  
  // 会话信息
  sessionInfo: {
    loginTime: null,
    lastActivity: null,
    expiresAt: null,
  },
  
  // 权限信息
  permissions: [],
  roles: [],
};

const authBackendSlice = createSlice({
  name: 'authBackend',
  initialState,
  reducers: {
    // 清除错误
    clearError: (state, action) => {
      const errorType = action.payload;
      if (errorType) {
        state.error[errorType] = null;
      } else {
        // 清除所有错误
        Object.keys(state.error).forEach(key => {
          state.error[key] = null;
        });
      }
    },
    
    // 更新最后活动时间
    updateLastActivity: (state) => {
      state.sessionInfo.lastActivity = new Date().toISOString();
    },
    
    // 设置权限
    setPermissions: (state, action) => {
      state.permissions = action.payload;
    },
    
    // 设置角色
    setRoles: (state, action) => {
      state.roles = action.payload;
    },
    
    // 手动登出（不调用后端）
    localLogout: (state) => {
      state.isAuthenticated = false;
      state.token = null;
      state.user = null;
      state.permissions = [];
      state.roles = [];
      state.sessionInfo = {
        loginTime: null,
        lastActivity: null,
        expiresAt: null,
      };
      
      // 清除本地存储
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
    },
  },
  extraReducers: (builder) => {
    // 登录
    builder
      .addCase(login.pending, (state) => {
        state.loading.login = true;
        state.error.login = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading.login = false;
        state.isAuthenticated = true;
        state.token = action.payload.token;
        state.user = action.payload.user;
        state.sessionInfo.loginTime = new Date().toISOString();
        state.sessionInfo.lastActivity = new Date().toISOString();
      })
      .addCase(login.rejected, (state, action) => {
        state.loading.login = false;
        state.error.login = action.payload;
        state.isAuthenticated = false;
        state.token = null;
        state.user = null;
      })
      
      // 登出
      .addCase(logout.pending, (state) => {
        state.loading.logout = true;
        state.error.logout = null;
      })
      .addCase(logout.fulfilled, (state) => {
        state.loading.logout = false;
        state.isAuthenticated = false;
        state.token = null;
        state.user = null;
        state.permissions = [];
        state.roles = [];
        state.sessionInfo = {
          loginTime: null,
          lastActivity: null,
          expiresAt: null,
        };
      })
      .addCase(logout.rejected, (state, action) => {
        state.loading.logout = false;
        state.error.logout = action.payload;
        // 即使登出失败，也要清除本地状态
        state.isAuthenticated = false;
        state.token = null;
        state.user = null;
        state.permissions = [];
        state.roles = [];
      })
      
      // 刷新token
      .addCase(refreshToken.pending, (state) => {
        state.loading.refresh = true;
        state.error.refresh = null;
      })
      .addCase(refreshToken.fulfilled, (state, action) => {
        state.loading.refresh = false;
        state.token = action.payload.token;
        if (action.payload.user) {
          state.user = action.payload.user;
        }
        state.sessionInfo.lastActivity = new Date().toISOString();
      })
      .addCase(refreshToken.rejected, (state, action) => {
        state.loading.refresh = false;
        state.error.refresh = action.payload;
        // token刷新失败，清除认证状态
        state.isAuthenticated = false;
        state.token = null;
        state.user = null;
        state.permissions = [];
        state.roles = [];
      })
      
      // 获取用户信息
      .addCase(fetchUserProfile.pending, (state) => {
        state.loading.profile = true;
        state.error.profile = null;
      })
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        state.loading.profile = false;
        state.user = action.payload;
        state.sessionInfo.lastActivity = new Date().toISOString();
      })
      .addCase(fetchUserProfile.rejected, (state, action) => {
        state.loading.profile = false;
        state.error.profile = action.payload;
      })
      
      // 更新用户信息
      .addCase(updateUserProfile.pending, (state) => {
        state.loading.update = true;
        state.error.update = null;
      })
      .addCase(updateUserProfile.fulfilled, (state, action) => {
        state.loading.update = false;
        state.user = action.payload;
        state.sessionInfo.lastActivity = new Date().toISOString();
      })
      .addCase(updateUserProfile.rejected, (state, action) => {
        state.loading.update = false;
        state.error.update = action.payload;
      })
      
      // 修改密码
      .addCase(changePassword.pending, (state) => {
        state.loading.changePassword = true;
        state.error.changePassword = null;
      })
      .addCase(changePassword.fulfilled, (state) => {
        state.loading.changePassword = false;
        state.sessionInfo.lastActivity = new Date().toISOString();
      })
      .addCase(changePassword.rejected, (state, action) => {
        state.loading.changePassword = false;
        state.error.changePassword = action.payload;
      })
      
      // 验证token
      .addCase(validateToken.pending, (state) => {
        state.loading.validate = true;
        state.error.validate = null;
      })
      .addCase(validateToken.fulfilled, (state, action) => {
        state.loading.validate = false;
        state.isAuthenticated = true;
        state.sessionInfo.lastActivity = new Date().toISOString();
        if (action.payload.user) {
          state.user = action.payload.user;
        }
      })
      .addCase(validateToken.rejected, (state, action) => {
        state.loading.validate = false;
        state.error.validate = action.payload;
        // token验证失败，清除认证状态
        state.isAuthenticated = false;
        state.token = null;
        state.user = null;
        state.permissions = [];
        state.roles = [];
      });
  },
});

export const {
  clearError,
  updateLastActivity,
  setPermissions,
  setRoles,
  localLogout,
} = authBackendSlice.actions;

export default authBackendSlice.reducer;