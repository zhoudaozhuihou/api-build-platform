import httpClient from '@api-build-example/shared-ui/api/httpClient.js';

class GroupManagementService {
  async getGroups(filters = {}, pagination = {}, sorting = {}) {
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

      const response = await httpClient.get('/api/v1/groups', { params });
      return response.data;
    } catch (error) {
      console.error('Error fetching groups:', error);
      throw error;
    }
  }

  async getGroup(groupId) {
    try {
      const response = await httpClient.get(`/api/v1/groups/${groupId}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching group ${groupId}:`, error);
      throw error;
    }
  }

  async createGroup(groupData) {
    try {
      const response = await httpClient.post('/api/v1/groups', groupData);
      return response.data;
    } catch (error) {
      console.error('Error creating group:', error);
      throw error;
    }
  }

  async updateGroup(groupId, groupData) {
    try {
      const response = await httpClient.put(`/api/v1/groups/${groupId}`, groupData);
      return response.data;
    } catch (error) {
      console.error(`Error updating group ${groupId}:`, error);
      throw error;
    }
  }

  async deleteGroup(groupId) {
    try {
      const response = await httpClient.delete(`/api/v1/groups/${groupId}`);
      return response.data;
    } catch (error) {
      console.error(`Error deleting group ${groupId}:`, error);
      throw error;
    }
  }
}

export default new GroupManagementService();