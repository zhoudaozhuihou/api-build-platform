import { createSlice, createAsyncThunk, createEntityAdapter, createSelector } from '@reduxjs/toolkit';
import httpClient from '@api-build-example/shared-ui/api/httpClient.js';

// API类型枚举
export const API_TYPES = {
  UPLOADED: 'uploaded',      // 上传的API信息（无需订阅，仅展示）
  LOWCODE_DB: 'lowcode_db',  // 低代码构建基于数据库的API（需要订阅）
  LOWCODE_DS: 'lowcode_ds',  // 低代码构建基于数据集的API（需要订阅）
};

// API状态枚举
export const API_STATUS = {
  DRAFT: 'draft',                // 草稿状态
  PENDING_REVIEW: 'pending_review', // 待审核
  APPROVED: 'approved',          // 已审核通过
  REJECTED: 'rejected',          // 审核拒绝
  PUBLISHED: 'published',        // 已发布
  DEPRECATED: 'deprecated',      // 已弃用
};

// API adapter
const apisAdapter = createEntityAdapter({
  selectId: api => api.id,
  sortComparer: (a, b) => b.createdAt.localeCompare(a.createdAt)
});

// 初始状态
export const initialState = {
  apis: [
    {
      id: 'api_001',
      name: '用户管理API',
      description: '用户相关的API集合',
      version: '1.0.0',
      basePath: '/api/v1/users',
      endpoints: [
        {
          id: 'endpoint_001',
          name: '获取用户列表',
          path: '/',
          method: 'GET',
          description: '获取所有用户列表',
          parameters: [
            {
              name: 'page',
              in: 'query',
              description: '页码',
              required: false,
              type: 'integer'
            },
            {
              name: 'size',
              in: 'query',
              description: '每页数量',
              required: false,
              type: 'integer'
            }
          ],
          responses: {
            '200': {
              description: '成功获取用户列表',
              schema: {
                type: 'array',
                items: {
                  $ref: '#/definitions/User'
                }
              }
            }
          }
        }
      ],
      dataset: 'dataset_001',
      status: 'active',
      createdAt: '2024-03-15T08:00:00Z',
      updatedAt: '2024-03-15T08:00:00Z'
    }
  ],
  status: 'idle',
  error: null,
  categories: [],
  selectedCategory: null,
  filters: {
    type: null,
    status: null,
    searchTerm: ''
  }
};

// 获取所有API
export const fetchApis = createAsyncThunk(
  'api/fetchApis',
  async ({ filters, pagination, sorting }) => {
    const { page = 1, pageSize = 10 } = pagination;
    const { field = 'updatedAt', order = 'desc' } = sorting;

    const params = {
      page,
      pageSize,
      sortBy: field,
      sortOrder: order,
      ...filters
    };

    const response = await httpClient.get('/api/v1/apis', { params });
    return response.data;
  }
);

// 获取所有分类
export const fetchCategories = createAsyncThunk(
  'apis/fetchCategories',
  async () => {
    try {
      // 这里可以替换为真实的API调用
      // 目前使用预设数据
      return [
        { id: '1', name: '用户服务', description: '用户相关的API服务' },
        { id: '2', name: '订单服务', description: '订单处理相关的API服务' },
        { id: '3', name: '商品服务', description: '商品管理相关的API服务' },
        { id: '4', name: '支付服务', description: '支付相关的API服务' },
        { id: '5', name: '消息服务', description: '消息推送相关的API服务' },
      ];
    } catch (error) {
      return Promise.reject(error.message);
    }
  }
);

// 创建新API
export const createApi = createAsyncThunk(
  'api/createApi',
  async (apiData) => {
    const response = await httpClient.post('/api/v1/apis', apiData);
    return response.data;
  }
);

// 更新API状态
export const updateApiStatus = createAsyncThunk(
  'apis/updateApiStatus',
  async ({ id, status }) => {
    const response = await httpClient.put(`/api/v1/apis/${id}/status`, { status });
    const updated = response.data;
    // 返回 { id, changes } 以兼容 adapter.updateOne
    return { id, changes: { status: updated.status } };
  }
);

// 绑定数据集到API
export const bindDatasetToApi = createAsyncThunk(
  'apis/bindDatasetToApi',
  async ({ apiId, datasetId, datasetName }) => {
    const response = await httpClient.post(`/api/v1/apis/${apiId}/bind-dataset`, { datasetId, datasetName });
    const updated = response.data;
    // 返回 { id, changes } 以兼容 adapter.updateOne
    return {
      id: apiId,
      changes: {
        datasetId: updated.datasetId,
        datasetName: updated.datasetName,
        isDatasetBound: true,
        type: API_TYPES.LOWCODE_DS,
      }
    };
  }
);

const apiSlice = createSlice({
  name: 'apis',
  initialState,
  reducers: {
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },
    setApiFilters: (state, action) => {
      state.filters = {
        ...state.filters,
        ...action.payload
      };
    },
    clearApiFilters: (state) => {
      state.filters = {
        type: null,
        status: null,
        searchTerm: ''
      };
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch APIs
      .addCase(fetchApis.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchApis.fulfilled, (state, action) => {
        state.status = 'succeeded';
        apisAdapter.setAll(state, action.payload);
      })
      .addCase(fetchApis.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      // Fetch Categories
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
      })
      // Create API
      .addCase(createApi.fulfilled, (state, action) => {
        apisAdapter.addOne(state, action.payload);
      })
      // Update API Status
      .addCase(updateApiStatus.fulfilled, (state, action) => {
        apisAdapter.updateOne(state, action.payload);
      })
      // Bind Dataset to API
      .addCase(bindDatasetToApi.fulfilled, (state, action) => {
        apisAdapter.updateOne(state, action.payload);
      });
  }
});

export const { 
  setSelectedCategory, 
  setApiFilters,
  clearApiFilters
} = apiSlice.actions;

// 导出适配器选择器
export const {
  selectAll: selectAllApis,
  selectById: selectApiById,
  selectIds: selectApiIds
} = apisAdapter.getSelectors(state => state.api);

// 自定义选择器
export const selectApisByCategory = createSelector(
  [selectAllApis, (state, categoryId) => categoryId],
  (apis, categoryId) => apis.filter(api => 
    api.categories?.includes(categoryId)
  )
);

export const selectFilteredApis = createSelector(
  [
    selectAllApis,
    (state) => state.api.filters,
    (state) => state.api.selectedCategory
  ],
  (apis, filters, selectedCategory) => {
    return apis.filter(api => {
      // 按分类筛选
      if (selectedCategory && !api.categories?.includes(selectedCategory)) {
        return false;
      }
      
      // 按API类型筛选
      if (filters.type && api.type !== filters.type) {
        return false;
      }
      
      // 按状态筛选
      if (filters.status && api.status !== filters.status) {
        return false;
      }
      
      // 按搜索词筛选
      if (filters.searchTerm) {
        const term = filters.searchTerm.toLowerCase();
        return (
          api.name.toLowerCase().includes(term) ||
          api.description.toLowerCase().includes(term) ||
          api.path.toLowerCase().includes(term)
        );
      }
      
      return true;
    });
  }
);

// 获取API统计数据
export const selectApiStats = createSelector(
  [selectAllApis],
  (apis) => {
    const total = apis.length;
    const byType = {
      [API_TYPES.UPLOADED]: apis.filter(api => api.type === API_TYPES.UPLOADED).length,
      [API_TYPES.LOWCODE_DB]: apis.filter(api => api.type === API_TYPES.LOWCODE_DB).length,
      [API_TYPES.LOWCODE_DS]: apis.filter(api => api.type === API_TYPES.LOWCODE_DS).length,
    };
    const byStatus = {
      [API_STATUS.DRAFT]: apis.filter(api => api.status === API_STATUS.DRAFT).length,
      [API_STATUS.PENDING_REVIEW]: apis.filter(api => api.status === API_STATUS.PENDING_REVIEW).length,
      [API_STATUS.APPROVED]: apis.filter(api => api.status === API_STATUS.APPROVED).length,
      [API_STATUS.REJECTED]: apis.filter(api => api.status === API_STATUS.REJECTED).length,
      [API_STATUS.PUBLISHED]: apis.filter(api => api.status === API_STATUS.PUBLISHED).length,
      [API_STATUS.DEPRECATED]: apis.filter(api => api.status === API_STATUS.DEPRECATED).length,
    };
    const withDataset = apis.filter(api => api.isDatasetBound).length;
    
    return {
      total,
      byType,
      byStatus,
      withDataset
    };
  }
);

export default apiSlice.reducer; 
export const deleteApi = createAsyncThunk(
  'api/deleteApi',
  async (id) => {
    await httpClient.delete(`/api/v1/apis/${id}`);
    return id;
  }
);

export const deployApi = createAsyncThunk(
  'api/deployApi',
  async (id) => {
    const response = await httpClient.post(`/api/v1/apis/${id}/deploy`);
    return response.data;
  }
);

export const testApiEndpoint = createAsyncThunk(
  'api/testApiEndpoint',
  async ({ id, testData }) => {
    const response = await httpClient.post(`/api/v1/apis/${id}/test`, testData);
    return response.data;
  }
);