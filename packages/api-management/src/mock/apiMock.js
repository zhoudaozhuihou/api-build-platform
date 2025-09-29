// API管理模块的Mock实现

// Mock数据
const mockApis = [
  {
    id: 'api_001',
    name: '用户管理API',
    description: '用户相关的API集合，包括用户注册、登录、信息管理等功能',
    version: '1.0.0',
    basePath: '/api/v1/users',
    status: 'published',
    type: 'lowcode_db',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-15T10:30:00Z',
    author: 'admin',
    tags: ['用户管理', '认证', '基础服务'],
    endpoints: [
      {
        id: 'endpoint_001',
        name: '获取用户列表',
        path: '/',
        method: 'GET',
        description: '分页获取用户列表',
        parameters: [
          { name: 'page', type: 'integer', required: false, description: '页码，默认1' },
          { name: 'limit', type: 'integer', required: false, description: '每页数量，默认10' },
          { name: 'search', type: 'string', required: false, description: '搜索关键词' }
        ],
        responses: {
          200: { description: '成功返回用户列表' },
          400: { description: '请求参数错误' },
          401: { description: '未授权访问' }
        }
      },
      {
        id: 'endpoint_002',
        name: '创建用户',
        path: '/',
        method: 'POST',
        description: '创建新用户',
        parameters: [
          { name: 'username', type: 'string', required: true, description: '用户名' },
          { name: 'email', type: 'string', required: true, description: '邮箱' },
          { name: 'password', type: 'string', required: true, description: '密码' }
        ],
        responses: {
          201: { description: '用户创建成功' },
          400: { description: '请求参数错误' },
          409: { description: '用户已存在' }
        }
      }
    ],
    metrics: {
      totalCalls: 1250,
      successRate: 98.5,
      avgResponseTime: 120,
      errorRate: 1.5
    }
  },
  {
    id: 'api_002',
    name: '订单管理API',
    description: '电商订单相关的API服务',
    version: '2.1.0',
    basePath: '/api/v2/orders',
    status: 'approved',
    type: 'lowcode_ds',
    createdAt: '2024-01-05T00:00:00Z',
    updatedAt: '2024-01-20T14:20:00Z',
    author: 'developer',
    tags: ['订单管理', '电商', '业务服务'],
    endpoints: [
      {
        id: 'endpoint_003',
        name: '获取订单详情',
        path: '/{orderId}',
        method: 'GET',
        description: '根据订单ID获取订单详情',
        parameters: [
          { name: 'orderId', type: 'string', required: true, description: '订单ID' }
        ],
        responses: {
          200: { description: '成功返回订单详情' },
          404: { description: '订单不存在' }
        }
      }
    ],
    metrics: {
      totalCalls: 850,
      successRate: 99.2,
      avgResponseTime: 95,
      errorRate: 0.8
    }
  },
  {
    id: 'api_003',
    name: '数据分析API',
    description: '提供数据统计和分析功能的API服务',
    version: '1.5.0',
    basePath: '/api/v1/analytics',
    status: 'draft',
    type: 'uploaded',
    createdAt: '2024-01-10T00:00:00Z',
    updatedAt: '2024-01-22T09:15:00Z',
    author: 'analyst',
    tags: ['数据分析', '统计', '报表'],
    endpoints: [
      {
        id: 'endpoint_004',
        name: '获取用户统计',
        path: '/users/stats',
        method: 'GET',
        description: '获取用户相关统计数据',
        parameters: [
          { name: 'startDate', type: 'string', required: false, description: '开始日期' },
          { name: 'endDate', type: 'string', required: false, description: '结束日期' }
        ],
        responses: {
          200: { description: '成功返回统计数据' }
        }
      }
    ],
    metrics: {
      totalCalls: 320,
      successRate: 97.8,
      avgResponseTime: 180,
      errorRate: 2.2
    }
  }
];

// Mock服务类
export class ApiMockService {
  constructor() {
    this.apis = [...mockApis];
    this.delay = 100; // 模拟网络延迟
  }

  // 模拟延迟
  async _delay() {
    return new Promise(resolve => setTimeout(resolve, this.delay));
  }

  // 生成ID
  _generateId() {
    return `api_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  // 获取API列表
  async getApis(params = {}) {
    await this._delay();
    
    let filteredApis = [...this.apis];
    
    // 搜索过滤
    if (params.search) {
      const searchTerm = params.search.toLowerCase();
      filteredApis = filteredApis.filter(api => 
        api.name.toLowerCase().includes(searchTerm) ||
        api.description.toLowerCase().includes(searchTerm) ||
        api.tags.some(tag => tag.toLowerCase().includes(searchTerm))
      );
    }
    
    // 状态过滤
    if (params.status) {
      filteredApis = filteredApis.filter(api => api.status === params.status);
    }
    
    // 类型过滤
    if (params.type) {
      filteredApis = filteredApis.filter(api => api.type === params.type);
    }
    
    // 分页
    const page = parseInt(params.page) || 1;
    const limit = parseInt(params.limit) || 10;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    
    const paginatedApis = filteredApis.slice(startIndex, endIndex);
    
    return {
      data: paginatedApis,
      pagination: {
        page,
        limit,
        total: filteredApis.length,
        totalPages: Math.ceil(filteredApis.length / limit)
      }
    };
  }

  // 获取API详情
  async getApiById(id) {
    await this._delay();
    
    const api = this.apis.find(api => api.id === id);
    if (!api) {
      throw new Error(`API with id ${id} not found`);
    }
    
    return api;
  }

  // 创建API
  async createApi(apiData) {
    await this._delay();
    
    const newApi = {
      id: this._generateId(),
      ...apiData,
      status: 'draft',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      metrics: {
        totalCalls: 0,
        successRate: 0,
        avgResponseTime: 0,
        errorRate: 0
      }
    };
    
    this.apis.unshift(newApi);
    return newApi;
  }

  // 更新API
  async updateApi(id, updateData) {
    await this._delay();
    
    const index = this.apis.findIndex(api => api.id === id);
    if (index === -1) {
      throw new Error(`API with id ${id} not found`);
    }
    
    const updatedApi = {
      ...this.apis[index],
      ...updateData,
      updatedAt: new Date().toISOString()
    };
    
    this.apis[index] = updatedApi;
    return updatedApi;
  }

  // 删除API
  async deleteApi(id) {
    await this._delay();
    
    const index = this.apis.findIndex(api => api.id === id);
    if (index === -1) {
      throw new Error(`API with id ${id} not found`);
    }
    
    this.apis.splice(index, 1);
    return { success: true, id };
  }

  // 发布API
  async publishApi(id) {
    await this._delay();
    
    const api = await this.updateApi(id, { 
      status: 'published',
      publishedAt: new Date().toISOString()
    });
    
    return api;
  }

  // 测试API
  async testApi(id, testData = {}) {
    await this._delay();
    
    const api = this.apis.find(api => api.id === id);
    if (!api) {
      throw new Error(`API with id ${id} not found`);
    }
    
    // 模拟测试结果
    const testResult = {
      success: Math.random() > 0.1, // 90% 成功率
      responseTime: Math.floor(Math.random() * 200) + 50, // 50-250ms
      statusCode: Math.random() > 0.1 ? 200 : 500,
      response: {
        message: 'API测试成功',
        data: { test: true, timestamp: new Date().toISOString() }
      },
      timestamp: new Date().toISOString()
    };
    
    if (!testResult.success) {
      testResult.error = {
        code: 'TEST_ERROR',
        message: '模拟的API测试错误'
      };
    }
    
    return testResult;
  }

  // 获取API统计信息
  async getApiStats() {
    await this._delay();
    
    const stats = {
      total: this.apis.length,
      published: this.apis.filter(api => api.status === 'published').length,
      draft: this.apis.filter(api => api.status === 'draft').length,
      approved: this.apis.filter(api => api.status === 'approved').length,
      rejected: this.apis.filter(api => api.status === 'rejected').length,
      totalCalls: this.apis.reduce((sum, api) => sum + (api.metrics?.totalCalls || 0), 0),
      avgSuccessRate: this.apis.reduce((sum, api) => sum + (api.metrics?.successRate || 0), 0) / this.apis.length
    };
    
    return stats;
  }
}

// 导出单例实例
export const apiMockService = new ApiMockService();

// 导出默认实例
export default apiMockService;