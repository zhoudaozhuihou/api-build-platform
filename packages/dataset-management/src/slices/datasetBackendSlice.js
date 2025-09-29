import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { httpClient as api } from '@api-build-example/config-utils';

// 异步thunk - 获取数据集列表
export const fetchDatasets = createAsyncThunk(
  'datasetBackend/fetchDatasets',
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await api.get('/datasets', { params });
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

// 异步thunk - 上传数据集
export const uploadDataset = createAsyncThunk(
  'datasetBackend/uploadDataset',
  async (formData, { rejectWithValue }) => {
    try {
      const response = await api.post('/datasets/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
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

// 异步thunk - 创建数据集
export const createDataset = createAsyncThunk(
  'datasetBackend/createDataset',
  async (datasetData, { rejectWithValue }) => {
    try {
      const response = await api.post('/datasets', datasetData);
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

// 异步thunk - 更新数据集
export const updateDataset = createAsyncThunk(
  'datasetBackend/updateDataset',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = await api.put(`/datasets/${id}`, data);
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

// 异步thunk - 删除数据集
export const deleteDataset = createAsyncThunk(
  'datasetBackend/deleteDataset',
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/datasets/${id}`);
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

// 异步thunk - 获取数据集详情
export const fetchDatasetDetails = createAsyncThunk(
  'datasetBackend/fetchDatasetDetails',
  async (id, { rejectWithValue }) => {
    try {
      const response = await api.get(`/datasets/${id}`);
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

// 异步thunk - 预览数据集数据
export const previewDataset = createAsyncThunk(
  'datasetBackend/previewDataset',
  async ({ id, params = {} }, { rejectWithValue }) => {
    try {
      const response = await api.get(`/datasets/${id}/preview`, { params });
      return {
        datasetId: id,
        data: response.data,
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

// 异步thunk - 验证数据集
export const validateDataset = createAsyncThunk(
  'datasetBackend/validateDataset',
  async (id, { rejectWithValue }) => {
    try {
      const response = await api.post(`/datasets/${id}/validate`);
      return {
        datasetId: id,
        validation: response.data,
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
  datasets: [],
  currentDataset: null,
  previewData: {},
  validationResults: {},
  
  // 加载状态
  loading: {
    fetch: false,
    upload: false,
    create: false,
    update: false,
    delete: false,
    details: false,
    preview: false,
    validate: false,
  },
  
  // 错误状态
  error: {
    fetch: null,
    upload: null,
    create: null,
    update: null,
    delete: null,
    details: null,
    preview: null,
    validate: null,
  },
  
  // 上传进度
  uploadProgress: 0,
  
  // 分页信息
  pagination: {
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  },
  
  // 筛选和排序
  filters: {
    type: '',
    status: '',
    search: '',
    dateRange: null,
  },
  
  // 最后更新时间
  lastUpdated: null,
};

const datasetBackendSlice = createSlice({
  name: 'datasetBackend',
  initialState,
  reducers: {
    // 设置当前数据集
    setCurrentDataset: (state, action) => {
      state.currentDataset = action.payload;
    },
    
    // 清除当前数据集
    clearCurrentDataset: (state) => {
      state.currentDataset = null;
    },
    
    // 设置筛选条件
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    
    // 清除筛选条件
    clearFilters: (state) => {
      state.filters = {
        type: '',
        status: '',
        search: '',
        dateRange: null,
      };
    },
    
    // 设置分页
    setPagination: (state, action) => {
      state.pagination = { ...state.pagination, ...action.payload };
    },
    
    // 设置上传进度
    setUploadProgress: (state, action) => {
      state.uploadProgress = action.payload;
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
    
    // 清除预览数据
    clearPreviewData: (state, action) => {
      if (action.payload) {
        delete state.previewData[action.payload];
      } else {
        state.previewData = {};
      }
    },
    
    // 清除验证结果
    clearValidationResults: (state, action) => {
      if (action.payload) {
        delete state.validationResults[action.payload];
      } else {
        state.validationResults = {};
      }
    },
  },
  extraReducers: (builder) => {
    // 获取数据集列表
    builder
      .addCase(fetchDatasets.pending, (state) => {
        state.loading.fetch = true;
        state.error.fetch = null;
      })
      .addCase(fetchDatasets.fulfilled, (state, action) => {
        state.loading.fetch = false;
        state.datasets = action.payload.data || [];
        if (action.payload.pagination) {
          state.pagination = { ...state.pagination, ...action.payload.pagination };
        }
        state.lastUpdated = new Date().toISOString();
      })
      .addCase(fetchDatasets.rejected, (state, action) => {
        state.loading.fetch = false;
        state.error.fetch = action.payload;
      })
      
      // 上传数据集
      .addCase(uploadDataset.pending, (state) => {
        state.loading.upload = true;
        state.error.upload = null;
        state.uploadProgress = 0;
      })
      .addCase(uploadDataset.fulfilled, (state, action) => {
        state.loading.upload = false;
        state.uploadProgress = 100;
        state.datasets.unshift(action.payload);
        state.lastUpdated = new Date().toISOString();
      })
      .addCase(uploadDataset.rejected, (state, action) => {
        state.loading.upload = false;
        state.uploadProgress = 0;
        state.error.upload = action.payload;
      })
      
      // 创建数据集
      .addCase(createDataset.pending, (state) => {
        state.loading.create = true;
        state.error.create = null;
      })
      .addCase(createDataset.fulfilled, (state, action) => {
        state.loading.create = false;
        state.datasets.unshift(action.payload);
        state.lastUpdated = new Date().toISOString();
      })
      .addCase(createDataset.rejected, (state, action) => {
        state.loading.create = false;
        state.error.create = action.payload;
      })
      
      // 更新数据集
      .addCase(updateDataset.pending, (state) => {
        state.loading.update = true;
        state.error.update = null;
      })
      .addCase(updateDataset.fulfilled, (state, action) => {
        state.loading.update = false;
        const index = state.datasets.findIndex(dataset => dataset.id === action.payload.id);
        if (index !== -1) {
          state.datasets[index] = action.payload;
        }
        if (state.currentDataset?.id === action.payload.id) {
          state.currentDataset = action.payload;
        }
        state.lastUpdated = new Date().toISOString();
      })
      .addCase(updateDataset.rejected, (state, action) => {
        state.loading.update = false;
        state.error.update = action.payload;
      })
      
      // 删除数据集
      .addCase(deleteDataset.pending, (state) => {
        state.loading.delete = true;
        state.error.delete = null;
      })
      .addCase(deleteDataset.fulfilled, (state, action) => {
        state.loading.delete = false;
        state.datasets = state.datasets.filter(dataset => dataset.id !== action.payload);
        if (state.currentDataset?.id === action.payload) {
          state.currentDataset = null;
        }
        state.lastUpdated = new Date().toISOString();
      })
      .addCase(deleteDataset.rejected, (state, action) => {
        state.loading.delete = false;
        state.error.delete = action.payload;
      })
      
      // 获取数据集详情
      .addCase(fetchDatasetDetails.pending, (state) => {
        state.loading.details = true;
        state.error.details = null;
      })
      .addCase(fetchDatasetDetails.fulfilled, (state, action) => {
        state.loading.details = false;
        state.currentDataset = action.payload;
      })
      .addCase(fetchDatasetDetails.rejected, (state, action) => {
        state.loading.details = false;
        state.error.details = action.payload;
      })
      
      // 预览数据集
      .addCase(previewDataset.pending, (state) => {
        state.loading.preview = true;
        state.error.preview = null;
      })
      .addCase(previewDataset.fulfilled, (state, action) => {
        state.loading.preview = false;
        state.previewData[action.payload.datasetId] = action.payload.data;
      })
      .addCase(previewDataset.rejected, (state, action) => {
        state.loading.preview = false;
        state.error.preview = action.payload;
      })
      
      // 验证数据集
      .addCase(validateDataset.pending, (state) => {
        state.loading.validate = true;
        state.error.validate = null;
      })
      .addCase(validateDataset.fulfilled, (state, action) => {
        state.loading.validate = false;
        state.validationResults[action.payload.datasetId] = action.payload.validation;
      })
      .addCase(validateDataset.rejected, (state, action) => {
        state.loading.validate = false;
        state.error.validate = action.payload;
      });
  },
});

export const {
  setCurrentDataset,
  clearCurrentDataset,
  setFilters,
  clearFilters,
  setPagination,
  setUploadProgress,
  clearError,
  clearPreviewData,
  clearValidationResults,
} = datasetBackendSlice.actions;

// 选择器
export const selectAllDatasets = (state) => state.datasetBackend.datasets;
export const selectDatasetLoading = (state) => state.datasetBackend.loading;
export const selectDatasetError = (state) => state.datasetBackend.error;
export const selectCurrentDataset = (state) => state.datasetBackend.currentDataset;
export const selectDatasetPagination = (state) => state.datasetBackend.pagination;
export const selectDatasetFilters = (state) => state.datasetBackend.filters;
export const selectUploadProgress = (state) => state.datasetBackend.uploadProgress;
export const selectPreviewData = (state) => state.datasetBackend.previewData;
export const selectValidationResults = (state) => state.datasetBackend.validationResults;

export default datasetBackendSlice.reducer;