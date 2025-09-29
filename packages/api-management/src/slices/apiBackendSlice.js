import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { httpClient as api } from '@api-build-example/config-utils';

// 异步thunk - 获取API列表
export const fetchApis = createAsyncThunk(
  'apiBackend/fetchApis',
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await api.get('/apis', { params });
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

// 异步thunk - 创建API
export const createApi = createAsyncThunk(
  'apiBackend/createApi',
  async (apiData, { rejectWithValue }) => {
    try {
      const response = await api.post('/apis', apiData);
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

// 异步thunk - 更新API
export const updateApi = createAsyncThunk(
  'apiBackend/updateApi',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = await api.put(`/apis/${id}`, data);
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

// 异步thunk - 删除API
export const deleteApi = createAsyncThunk(
  'apiBackend/deleteApi',
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/apis/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue({
        message: error.message,
        status: error.response?.status,
        data: error.response?.data,
      });
    }
  }
);

// 异步thunk - 发布API
export const publishApi = createAsyncThunk(
  'apiBackend/publishApi',
  async (id, { rejectWithValue }) => {
    try {
      const response = await api.post(`/apis/${id}/publish`);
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

// 异步thunk - 测试API
export const testApi = createAsyncThunk(
  'apiBackend/testApi',
  async ({ id, testData }, { rejectWithValue }) => {
    try {
      const response = await api.post(`/apis/${id}/test`, testData);
      return {
        apiId: id,
        result: response.data,
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      return rejectWithValue({
        message: error.message,
        status: error.response?.status,
        data: error.response?.data,
      });
    }
  }
);

const initialState = {
  // 数据
  apis: [],
  currentApi: null,
  testResults: {},
  
  // 加载状态
  loading: {
    fetch: false,
    create: false,
    update: false,
    delete: false,
    publish: false,
    test: false,
  },
  
  // 错误状态
  error: {
    fetch: null,
    create: null,
    update: null,
    delete: null,
    publish: null,
    test: null,
  },
  
  // 分页信息
  pagination: {
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  },
  
  // 筛选和排序
  filters: {
    status: '',
    type: '',
    search: '',
  },
  
  // 最后更新时间
  lastUpdated: null,
};

const apiBackendSlice = createSlice({
  name: 'apiBackend',
  initialState,
  reducers: {
    // 设置当前API
    setCurrentApi: (state, action) => {
      state.currentApi = action.payload;
    },
    
    // 清除当前API
    clearCurrentApi: (state) => {
      state.currentApi = null;
    },
    
    // 设置筛选条件
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    
    // 清除筛选条件
    clearFilters: (state) => {
      state.filters = {
        status: '',
        type: '',
        search: '',
      };
    },
    
    // 设置分页
    setPagination: (state, action) => {
      state.pagination = { ...state.pagination, ...action.payload };
    },
    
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
    
    // 清除测试结果
    clearTestResults: (state) => {
      state.testResults = {};
    },
  },
  extraReducers: (builder) => {
    // 获取API列表
    builder
      .addCase(fetchApis.pending, (state) => {
        state.loading.fetch = true;
        state.error.fetch = null;
      })
      .addCase(fetchApis.fulfilled, (state, action) => {
        state.loading.fetch = false;
        state.apis = action.payload.data || [];
        if (action.payload.pagination) {
          state.pagination = { ...state.pagination, ...action.payload.pagination };
        }
        state.lastUpdated = new Date().toISOString();
      })
      .addCase(fetchApis.rejected, (state, action) => {
        state.loading.fetch = false;
        state.error.fetch = action.payload;
      })
      
      // 创建API
      .addCase(createApi.pending, (state) => {
        state.loading.create = true;
        state.error.create = null;
      })
      .addCase(createApi.fulfilled, (state, action) => {
        state.loading.create = false;
        state.apis.unshift(action.payload);
        state.lastUpdated = new Date().toISOString();
      })
      .addCase(createApi.rejected, (state, action) => {
        state.loading.create = false;
        state.error.create = action.payload;
      })
      
      // 更新API
      .addCase(updateApi.pending, (state) => {
        state.loading.update = true;
        state.error.update = null;
      })
      .addCase(updateApi.fulfilled, (state, action) => {
        state.loading.update = false;
        const index = state.apis.findIndex(api => api.id === action.payload.id);
        if (index !== -1) {
          state.apis[index] = action.payload;
        }
        if (state.currentApi?.id === action.payload.id) {
          state.currentApi = action.payload;
        }
        state.lastUpdated = new Date().toISOString();
      })
      .addCase(updateApi.rejected, (state, action) => {
        state.loading.update = false;
        state.error.update = action.payload;
      })
      
      // 删除API
      .addCase(deleteApi.pending, (state) => {
        state.loading.delete = true;
        state.error.delete = null;
      })
      .addCase(deleteApi.fulfilled, (state, action) => {
        state.loading.delete = false;
        state.apis = state.apis.filter(api => api.id !== action.payload);
        if (state.currentApi?.id === action.payload) {
          state.currentApi = null;
        }
        state.lastUpdated = new Date().toISOString();
      })
      .addCase(deleteApi.rejected, (state, action) => {
        state.loading.delete = false;
        state.error.delete = action.payload;
      })
      
      // 发布API
      .addCase(publishApi.pending, (state) => {
        state.loading.publish = true;
        state.error.publish = null;
      })
      .addCase(publishApi.fulfilled, (state, action) => {
        state.loading.publish = false;
        const index = state.apis.findIndex(api => api.id === action.payload.id);
        if (index !== -1) {
          state.apis[index] = action.payload;
        }
        if (state.currentApi?.id === action.payload.id) {
          state.currentApi = action.payload;
        }
        state.lastUpdated = new Date().toISOString();
      })
      .addCase(publishApi.rejected, (state, action) => {
        state.loading.publish = false;
        state.error.publish = action.payload;
      })
      
      // 测试API
      .addCase(testApi.pending, (state) => {
        state.loading.test = true;
        state.error.test = null;
      })
      .addCase(testApi.fulfilled, (state, action) => {
        state.loading.test = false;
        state.testResults[action.payload.apiId] = action.payload;
      })
      .addCase(testApi.rejected, (state, action) => {
        state.loading.test = false;
        state.error.test = action.payload;
      });
  },
});

export const {
  setCurrentApi,
  clearCurrentApi,
  setFilters,
  clearFilters,
  setPagination,
  clearError,
  clearTestResults,
} = apiBackendSlice.actions;

// 选择器
export const selectAllApis = (state) => state.apiBackend.apis;
export const selectApiLoading = (state) => state.apiBackend.loading;
export const selectApiError = (state) => state.apiBackend.error;
export const selectCurrentApi = (state) => state.apiBackend.currentApi;
export const selectApiFilters = (state) => state.apiBackend.filters;
export const selectApiPagination = (state) => state.apiBackend.pagination;
export const selectTestResults = (state) => state.apiBackend.testResults;

export default apiBackendSlice.reducer;