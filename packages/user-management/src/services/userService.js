import { httpClient } from '@api-build-example/config-utils/httpClient';
import { modeConfig } from '@api-build-example/config-utils/modeConfig';

// User service for API interactions
export const userService = {
  // Get all users with pagination
  async getUsers(params = {}) {
    const { page = 1, pageSize = 10, search = '', role = '' } = params;
    
    if (modeConfig.isMockMode) {
      // Mock implementation
      const mockUsers = [
        {
          id: 1,
          username: 'admin',
          email: 'admin@example.com',
          role: 'admin',
          status: 'active',
          createdAt: '2024-01-01T00:00:00Z',
          lastLogin: '2024-01-15T10:30:00Z'
        },
        {
          id: 2,
          username: 'user1',
          email: 'user1@example.com',
          role: 'user',
          status: 'active',
          createdAt: '2024-01-02T00:00:00Z',
          lastLogin: '2024-01-14T15:20:00Z'
        },
        {
          id: 3,
          username: 'user2',
          email: 'user2@example.com',
          role: 'user',
          status: 'inactive',
          createdAt: '2024-01-03T00:00:00Z',
          lastLogin: '2024-01-10T09:15:00Z'
        }
      ];

      // Apply filters
      let filteredUsers = mockUsers;
      if (search) {
        filteredUsers = filteredUsers.filter(user => 
          user.username.toLowerCase().includes(search.toLowerCase()) ||
          user.email.toLowerCase().includes(search.toLowerCase())
        );
      }
      if (role) {
        filteredUsers = filteredUsers.filter(user => user.role === role);
      }

      // Apply pagination
      const startIndex = (page - 1) * pageSize;
      const endIndex = startIndex + pageSize;
      const paginatedUsers = filteredUsers.slice(startIndex, endIndex);

      return {
        data: {
          users: paginatedUsers,
          totalCount: filteredUsers.length,
          currentPage: page,
          pageSize: pageSize,
          totalPages: Math.ceil(filteredUsers.length / pageSize)
        }
      };
    }

    // Real API implementation
    return httpClient.get('/api/users', {
      params: { page, pageSize, search, role }
    });
  },

  // Get user by ID
  async getUserById(id) {
    if (modeConfig.isMockMode) {
      const mockUser = {
        id: id,
        username: `user${id}`,
        email: `user${id}@example.com`,
        role: id === 1 ? 'admin' : 'user',
        status: 'active',
        createdAt: '2024-01-01T00:00:00Z',
        lastLogin: '2024-01-15T10:30:00Z',
        profile: {
          firstName: 'John',
          lastName: 'Doe',
          phone: '+1234567890',
          avatar: null
        }
      };
      return { data: mockUser };
    }

    return httpClient.get(`/api/users/${id}`);
  },

  // Create new user
  async createUser(userData) {
    if (modeConfig.isMockMode) {
      const newUser = {
        id: Date.now(),
        ...userData,
        status: 'active',
        createdAt: new Date().toISOString(),
        lastLogin: null
      };
      return { data: newUser };
    }

    return httpClient.post('/api/users', userData);
  },

  // Update user
  async updateUser(id, userData) {
    if (modeConfig.isMockMode) {
      const updatedUser = {
        id: id,
        ...userData,
        updatedAt: new Date().toISOString()
      };
      return { data: updatedUser };
    }

    return httpClient.put(`/api/users/${id}`, userData);
  },

  // Delete user
  async deleteUser(id) {
    if (modeConfig.isMockMode) {
      return { data: { success: true, message: 'User deleted successfully' } };
    }

    return httpClient.delete(`/api/users/${id}`);
  },

  // Update user status
  async updateUserStatus(id, status) {
    if (modeConfig.isMockMode) {
      return {
        data: {
          id: id,
          status: status,
          updatedAt: new Date().toISOString()
        }
      };
    }

    return httpClient.patch(`/api/users/${id}/status`, { status });
  },

  // Get user roles
  async getUserRoles() {
    if (modeConfig.isMockMode) {
      return {
        data: [
          { id: 'admin', name: 'Administrator', permissions: ['all'] },
          { id: 'user', name: 'Regular User', permissions: ['read'] },
          { id: 'moderator', name: 'Moderator', permissions: ['read', 'write'] }
        ]
      };
    }

    return httpClient.get('/api/users/roles');
  },

  // Update user password
  async updatePassword(id, passwordData) {
    if (modeConfig.isMockMode) {
      return {
        data: {
          success: true,
          message: 'Password updated successfully'
        }
      };
    }

    return httpClient.patch(`/api/users/${id}/password`, passwordData);
  }
};