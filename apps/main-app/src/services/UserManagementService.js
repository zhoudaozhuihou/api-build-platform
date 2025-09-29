import httpClient from '@api-build-example/shared-ui/api/httpClient.js';

class UserManagementService {
  async getUsers(filters = {}, pagination = {}, sorting = {}) {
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

      const response = await httpClient.get('/api/v1/users', { params });
      return response.data;
    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  }

  async getUser(userId) {
    try {
      const response = await httpClient.get(`/api/v1/users/${userId}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching user ${userId}:`, error);
      throw error;
    }
  }

  async createUser(userData) {
    try {
      const response = await httpClient.post('/api/v1/users', userData);
      return response.data;
    } catch (error) {
      console.error('Error creating user:', error);
      throw error;
    }
  }

  async updateUser(userId, userData) {
    try {
      const response = await httpClient.put(`/api/v1/users/${userId}`, userData);
      return response.data;
    } catch (error) {
      console.error(`Error updating user ${userId}:`, error);
      throw error;
    }
  }

  async deleteUser(userId) {
    try {
      const response = await httpClient.delete(`/api/v1/users/${userId}`);
      return response.data;
    } catch (error) {
      console.error(`Error deleting user ${userId}:`, error);
      throw error;
    }
  }
}

export default new UserManagementService();