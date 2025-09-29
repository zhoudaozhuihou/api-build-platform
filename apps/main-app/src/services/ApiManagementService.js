import httpClient from '@api-build-example/shared-ui/api/httpClient.js';

class ApiManagementService {
  async getApis(filters = {}, pagination = {}, sorting = {}) {
    try {
      const { page = 1, pageSize = 10 } = pagination;
      const { field = 'createdAt', order = 'desc' } = sorting;
      
      const params = {
        page,
        pageSize,
        sortBy: field,
        sortOrder: order,
        ...filters
      };
      
      const response = await httpClient.get('/api/v1/apis', { params });
      return response.data;
    } catch (error) {
      console.error('Error fetching APIs:', error);
      throw error;
    }
  }

  async getApi(apiId) {
    try {
      const response = await httpClient.get(`/api/v1/apis/${apiId}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching API ${apiId}:`, error);
      throw error;
    }
  }

  async createApi(apiData) {
    try {
      const response = await httpClient.post('/api/v1/apis', apiData);
      return response.data;
    } catch (error) {
      console.error('Error creating API:', error);
      throw error;
    }
  }

  async updateApi(apiId, apiData) {
    try {
      const response = await httpClient.put(`/api/v1/apis/${apiId}`, apiData);
      return response.data;
    } catch (error) {
      console.error(`Error updating API ${apiId}:`, error);
      throw error;
    }
  }

  async deleteApi(apiId) {
    try {
      const response = await httpClient.delete(`/api/v1/apis/${apiId}`);
      return response.data;
    } catch (error) {
      console.error(`Error deleting API ${apiId}:`, error);
      throw error;
    }
  }
}

export default new ApiManagementService();