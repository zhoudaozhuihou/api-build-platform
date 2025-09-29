import httpClient from '@api-build-example/shared-ui/api/httpClient.js';

class DatasetManagementService {
  async getDatasets(filters = {}, pagination = {}, sorting = {}) {
    try {
      const { page = 1, pageSize = 10 } = pagination;
      const { field = 'updatedAt', order = 'desc' } = sorting;
      
      const params = {
        page,
        pageSize,
        sortBy: field,
        sortOrder: order,
        ...filters
      };
      
      const response = await httpClient.get('/api/v1/datasets', { params });
      return response.data;
    } catch (error) {
      console.error('Error fetching datasets:', error);
      throw error;
    }
  }

  async getDatasetCategories() {
    try {
      const response = await httpClient.get('/api/v1/datasets/categories');
      return response.data;
    } catch (error) {
      console.error('Error fetching dataset categories:', error);
      throw error;
    }
  }

  async getDatasetById(datasetId) {
    try {
      const response = await httpClient.get(`/api/v1/datasets/${datasetId}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching dataset ${datasetId}:`, error);
      throw error;
    }
  }

  // 新增：创建数据集（表单模式）
  async createDataset(datasetData) {
    try {
      const response = await httpClient.post('/api/v1/datasets', datasetData, {
        headers: { 'Content-Type': 'application/json' },
      });
      return response.data;
    } catch (error) {
      console.error('Error creating dataset:', error);
      throw error;
    }
  }

  async uploadDataset(formData, onProgress) {
    try {
      // 当处于 mock 模式且传入的是 FormData 时，将其转换为 JSON 以适配当前 mock server
      const isFormData = typeof FormData !== 'undefined' && formData instanceof FormData;
      const apiMode = (typeof window !== 'undefined' && (window.__API_MODE__ || import.meta.env.REACT_APP_API_MODE)) || process.env.REACT_APP_API_MODE || 'mock';
      const isMock = apiMode === 'mock';

      if (isMock && isFormData) {
        // 提取 metadata 和 files 的名称/大小，构造 JSON payload
        let metadata = {};
        const files = [];
        for (const [key, value] of formData.entries()) {
          if (key === 'metadata') {
            try {
              metadata = JSON.parse(value);
            } catch (e) {
              metadata = {};
            }
          } else if (key === 'files' && value) {
            files.push({ name: value.name, size: value.size });
          }
        }
        const payload = { ...metadata, files, uploadMode: 'file' };
        const response = await httpClient.post('/api/v1/datasets', payload, {
          headers: { 'Content-Type': 'application/json' },
        });
        return response.data;
      }

      // 非 mock 模式或不是 FormData，走原来的 multipart 上传逻辑
      const response = await httpClient.post('/api/v1/datasets', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          if (onProgress && typeof onProgress === 'function') {
            onProgress(percentCompleted);
          }
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error uploading dataset:', error);
      throw error;
    }
  }

  async updateDataset(datasetId, datasetData) {
    try {
      const response = await httpClient.put(`/api/v1/datasets/${datasetId}`, datasetData);
      return response.data;
    } catch (error) {
      console.error(`Error updating dataset ${datasetId}:`, error);
      throw error;
    }
  }

  async deleteDataset(datasetId) {
    try {
      const response = await httpClient.delete(`/api/v1/datasets/${datasetId}`);
      return response.data;
    } catch (error) {
      console.error(`Error deleting dataset ${datasetId}:`, error);
      throw error;
    }
  }

  async downloadDataset(datasetId) {
    try {
      const response = await httpClient.get(`/api/v1/datasets/${datasetId}/download`, {
        responseType: 'blob'
      });
      return response.data;
    } catch (error) {
      console.error(`Error downloading dataset ${datasetId}:`, error);
      throw error;
    }
  }

  async shareDataset(datasetId, userIds, permissionLevel = 'read') {
    try {
      const response = await httpClient.post(`/api/v1/datasets/${datasetId}/share`, {
        userIds,
        permissionLevel
      });
      return response.data;
    } catch (error) {
      console.error(`Error sharing dataset ${datasetId}:`, error);
      throw error;
    }
  }

  async toggleBookmark(datasetId, isBookmarked) {
    try {
      const method = isBookmarked ? 'post' : 'delete';
      const response = await httpClient[method](`/api/v1/datasets/${datasetId}/bookmark`);
      return response.data;
    } catch (error) {
      console.error(`Error toggling bookmark for dataset ${datasetId}:`, error);
      throw error;
    }
  }

  async getDatasetAnalytics(datasetId, timeRange = {}) {
    try {
      const response = await httpClient.get(`/api/v1/datasets/${datasetId}/analytics`, {
        params: timeRange
      });
      return response.data;
    } catch (error) {
      console.error(`Error fetching analytics for dataset ${datasetId}:`, error);
      throw error;
    }
  }

  async visualizeDataset(datasetId, visualizationOptions = {}) {
    try {
      const response = await httpClient.post(`/api/v1/datasets/${datasetId}/visualize`, visualizationOptions);
      return response.data;
    } catch (error) {
      console.error(`Error visualizing dataset ${datasetId}:`, error);
      throw error;
    }
  }

  async createDatasetVersion(datasetId, formData) {
    try {
      const response = await httpClient.post(`/api/v1/datasets/${datasetId}/versions`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      return response.data;
    } catch (error) {
      console.error(`Error creating new version for dataset ${datasetId}:`, error);
      throw error;
    }
  }

  async getDatasetVersions(datasetId) {
    try {
      const response = await httpClient.get(`/api/v1/datasets/${datasetId}/versions`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching versions for dataset ${datasetId}:`, error);
      throw error;
    }
  }

  async transformDataset(datasetId, transformationOptions) {
    try {
      const response = await httpClient.post(`/api/v1/datasets/${datasetId}/transform`, transformationOptions);
      return response.data;
    } catch (error) {
      console.error(`Error transforming dataset ${datasetId}:`, error);
      throw error;
    }
  }
}

export default new DatasetManagementService();