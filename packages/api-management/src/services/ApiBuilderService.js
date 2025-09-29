// 简单的ApiBuilderService占位符实现
export const API_TYPES = {
  GET: 'GET',
  POST: 'POST',
  PUT: 'PUT',
  DELETE: 'DELETE',
  PATCH: 'PATCH'
};

export const JOIN_TYPES = {
  INNER: 'INNER',
  LEFT: 'LEFT',
  RIGHT: 'RIGHT',
  FULL: 'FULL'
};

class ApiBuilderService {
  static async createApi(config) {
    // 模拟创建API
    return {
      id: Date.now(),
      name: config.name,
      endpoint: config.endpoint,
      type: config.type,
      createdAt: new Date().toISOString()
    };
  }

  static async getApis() {
    // 模拟返回API列表
    return [
      {
        id: 1,
        name: '用户列表API',
        endpoint: '/api/users',
        type: 'GET',
        createdAt: '2024-01-01T00:00:00.000Z'
      },
      {
        id: 2,
        name: '创建用户API',
        endpoint: '/api/users',
        type: 'POST',
        createdAt: '2024-01-01T00:00:00.000Z'
      }
    ];
  }

  static async updateApi(id, config) {
    // 模拟更新API
    return {
      id,
      ...config,
      updatedAt: new Date().toISOString()
    };
  }

  static async deleteApi(id) {
    // 模拟删除API
    return { success: true };
  }
}

export default ApiBuilderService;