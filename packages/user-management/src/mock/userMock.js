// 用户管理模块的Mock实现

// Mock数据
const mockUsers = [
  {
    id: 'user_001',
    username: 'admin',
    email: 'admin@example.com',
    firstName: '管理员',
    lastName: '系统',
    fullName: '系统管理员',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
    role: 'admin',
    status: 'active',
    department: 'IT部门',
    position: '系统管理员',
    phone: '+86 138-0000-0001',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-15T10:30:00Z',
    lastLoginAt: '2024-01-25T08:30:00Z',
    loginCount: 156,
    permissions: ['user:read', 'user:write', 'user:delete', 'admin:all'],
    preferences: {
      theme: 'light',
      language: 'zh-CN',
      timezone: 'Asia/Shanghai',
      notifications: {
        email: true,
        push: true,
        sms: false
      }
    },
    profile: {
      bio: '系统管理员，负责平台的整体运维和管理工作',
      location: '北京',
      website: 'https://example.com',
      social: {
        github: 'admin',
        linkedin: 'admin'
      }
    }
  },
  {
    id: 'user_002',
    username: 'developer',
    email: 'developer@example.com',
    firstName: '开发者',
    lastName: '张',
    fullName: '张开发者',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=developer',
    role: 'developer',
    status: 'active',
    department: '研发部门',
    position: '高级开发工程师',
    phone: '+86 138-0000-0002',
    createdAt: '2024-01-02T00:00:00Z',
    updatedAt: '2024-01-20T14:20:00Z',
    lastLoginAt: '2024-01-25T09:15:00Z',
    loginCount: 89,
    permissions: ['user:read', 'api:read', 'api:write', 'dataset:read'],
    preferences: {
      theme: 'dark',
      language: 'zh-CN',
      timezone: 'Asia/Shanghai',
      notifications: {
        email: true,
        push: false,
        sms: false
      }
    },
    profile: {
      bio: '专注于API开发和数据处理的全栈开发工程师',
      location: '上海',
      website: 'https://dev.example.com',
      social: {
        github: 'developer-zhang',
        linkedin: 'zhang-developer'
      }
    }
  },
  {
    id: 'user_003',
    username: 'analyst',
    email: 'analyst@example.com',
    firstName: '分析师',
    lastName: '李',
    fullName: '李分析师',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=analyst',
    role: 'analyst',
    status: 'active',
    department: '数据部门',
    position: '数据分析师',
    phone: '+86 138-0000-0003',
    createdAt: '2024-01-03T00:00:00Z',
    updatedAt: '2024-01-22T09:15:00Z',
    lastLoginAt: '2024-01-24T16:45:00Z',
    loginCount: 67,
    permissions: ['user:read', 'dataset:read', 'dataset:write', 'analytics:read'],
    preferences: {
      theme: 'light',
      language: 'zh-CN',
      timezone: 'Asia/Shanghai',
      notifications: {
        email: true,
        push: true,
        sms: true
      }
    },
    profile: {
      bio: '专业的数据分析师，擅长数据挖掘和商业智能分析',
      location: '深圳',
      website: 'https://analytics.example.com',
      social: {
        github: 'analyst-li',
        linkedin: 'li-analyst'
      }
    }
  },
  {
    id: 'user_004',
    username: 'viewer',
    email: 'viewer@example.com',
    firstName: '观察者',
    lastName: '王',
    fullName: '王观察者',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=viewer',
    role: 'viewer',
    status: 'inactive',
    department: '业务部门',
    position: '业务专员',
    phone: '+86 138-0000-0004',
    createdAt: '2024-01-04T00:00:00Z',
    updatedAt: '2024-01-18T11:20:00Z',
    lastLoginAt: '2024-01-20T10:30:00Z',
    loginCount: 23,
    permissions: ['user:read', 'api:read', 'dataset:read'],
    preferences: {
      theme: 'light',
      language: 'zh-CN',
      timezone: 'Asia/Shanghai',
      notifications: {
        email: false,
        push: false,
        sms: false
      }
    },
    profile: {
      bio: '业务部门专员，主要负责数据查看和业务分析',
      location: '广州',
      website: '',
      social: {
        github: '',
        linkedin: 'wang-viewer'
      }
    }
  },
  {
    id: 'user_005',
    username: 'guest',
    email: 'guest@example.com',
    firstName: '访客',
    lastName: '赵',
    fullName: '赵访客',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=guest',
    role: 'guest',
    status: 'pending',
    department: '外部',
    position: '访客用户',
    phone: '+86 138-0000-0005',
    createdAt: '2024-01-23T00:00:00Z',
    updatedAt: '2024-01-23T00:00:00Z',
    lastLoginAt: null,
    loginCount: 0,
    permissions: ['user:read'],
    preferences: {
      theme: 'light',
      language: 'zh-CN',
      timezone: 'Asia/Shanghai',
      notifications: {
        email: true,
        push: false,
        sms: false
      }
    },
    profile: {
      bio: '新注册的访客用户，等待审核中',
      location: '',
      website: '',
      social: {
        github: '',
        linkedin: ''
      }
    }
  }
];

// 角色权限配置
const rolePermissions = {
  admin: ['user:read', 'user:write', 'user:delete', 'admin:all', 'api:all', 'dataset:all', 'analytics:all'],
  developer: ['user:read', 'api:read', 'api:write', 'dataset:read', 'dataset:write'],
  analyst: ['user:read', 'dataset:read', 'dataset:write', 'analytics:read', 'analytics:write'],
  viewer: ['user:read', 'api:read', 'dataset:read', 'analytics:read'],
  guest: ['user:read']
};

// Mock服务类
export class UserMockService {
  constructor() {
    this.users = [...mockUsers];
    this.delay = 120; // 模拟网络延迟
    this.currentUser = null;
  }

  // 模拟延迟
  async _delay() {
    return new Promise(resolve => setTimeout(resolve, this.delay));
  }

  // 生成ID
  _generateId() {
    return `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  // 生成头像URL
  _generateAvatar(username) {
    return `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`;
  }

  // 用户登录
  async login(credentials) {
    await this._delay();
    
    const { username, password, email } = credentials;
    
    // 查找用户
    const user = this.users.find(u => 
      u.username === username || u.email === email
    );
    
    if (!user) {
      throw new Error('用户不存在');
    }
    
    if (user.status !== 'active') {
      throw new Error('用户账户未激活或已被禁用');
    }
    
    // 简单的密码验证（实际应用中应该使用加密）
    if (password !== 'password123') {
      throw new Error('密码错误');
    }
    
    // 更新登录信息
    user.lastLoginAt = new Date().toISOString();
    user.loginCount += 1;
    
    this.currentUser = user;
    
    // 生成模拟token
    const token = `mock_token_${user.id}_${Date.now()}`;
    const refreshToken = `mock_refresh_${user.id}_${Date.now()}`;
    
    return {
      user: {
        ...user,
        password: undefined // 不返回密码
      },
      token,
      refreshToken,
      expiresIn: 3600, // 1小时
      tokenType: 'Bearer'
    };
  }

  // 用户登出
  async logout() {
    await this._delay();
    
    this.currentUser = null;
    
    return {
      success: true,
      message: '登出成功'
    };
  }

  // 获取当前用户信息
  async getCurrentUser() {
    await this._delay();
    
    if (!this.currentUser) {
      throw new Error('用户未登录');
    }
    
    return {
      ...this.currentUser,
      password: undefined
    };
  }

  // 获取用户列表
  async getUsers(params = {}) {
    await this._delay();
    
    let filteredUsers = [...this.users];
    
    // 搜索过滤
    if (params.search) {
      const searchTerm = params.search.toLowerCase();
      filteredUsers = filteredUsers.filter(user => 
        user.username.toLowerCase().includes(searchTerm) ||
        user.email.toLowerCase().includes(searchTerm) ||
        user.fullName.toLowerCase().includes(searchTerm) ||
        user.department.toLowerCase().includes(searchTerm)
      );
    }
    
    // 角色过滤
    if (params.role) {
      filteredUsers = filteredUsers.filter(user => user.role === params.role);
    }
    
    // 状态过滤
    if (params.status) {
      filteredUsers = filteredUsers.filter(user => user.status === params.status);
    }
    
    // 部门过滤
    if (params.department) {
      filteredUsers = filteredUsers.filter(user => user.department === params.department);
    }
    
    // 排序
    if (params.sortBy) {
      const sortField = params.sortBy;
      const sortOrder = params.sortOrder === 'desc' ? -1 : 1;
      
      filteredUsers.sort((a, b) => {
        let aVal = a[sortField];
        let bVal = b[sortField];
        
        if (typeof aVal === 'string') {
          return aVal.localeCompare(bVal) * sortOrder;
        }
        
        return (aVal - bVal) * sortOrder;
      });
    }
    
    // 分页
    const page = parseInt(params.page) || 1;
    const limit = parseInt(params.limit) || 10;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    
    const paginatedUsers = filteredUsers.slice(startIndex, endIndex);
    
    return {
      data: paginatedUsers.map(user => ({
        ...user,
        password: undefined // 不返回密码
      })),
      pagination: {
        page,
        limit,
        total: filteredUsers.length,
        totalPages: Math.ceil(filteredUsers.length / limit)
      }
    };
  }

  // 获取用户详情
  async getUserById(id) {
    await this._delay();
    
    const user = this.users.find(user => user.id === id);
    if (!user) {
      throw new Error(`User with id ${id} not found`);
    }
    
    return {
      ...user,
      password: undefined
    };
  }

  // 创建用户
  async createUser(userData) {
    await this._delay();
    
    // 检查用户名和邮箱是否已存在
    const existingUser = this.users.find(u => 
      u.username === userData.username || u.email === userData.email
    );
    
    if (existingUser) {
      throw new Error('用户名或邮箱已存在');
    }
    
    const newUser = {
      id: this._generateId(),
      ...userData,
      avatar: userData.avatar || this._generateAvatar(userData.username),
      status: userData.status || 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      lastLoginAt: null,
      loginCount: 0,
      permissions: rolePermissions[userData.role] || rolePermissions.guest,
      preferences: {
        theme: 'light',
        language: 'zh-CN',
        timezone: 'Asia/Shanghai',
        notifications: {
          email: true,
          push: false,
          sms: false
        }
      },
      profile: {
        bio: '',
        location: '',
        website: '',
        social: {
          github: '',
          linkedin: ''
        }
      }
    };
    
    this.users.unshift(newUser);
    
    return {
      ...newUser,
      password: undefined
    };
  }

  // 更新用户
  async updateUser(id, updateData) {
    await this._delay();
    
    const index = this.users.findIndex(user => user.id === id);
    if (index === -1) {
      throw new Error(`User with id ${id} not found`);
    }
    
    // 如果更新角色，同时更新权限
    if (updateData.role && updateData.role !== this.users[index].role) {
      updateData.permissions = rolePermissions[updateData.role] || rolePermissions.guest;
    }
    
    const updatedUser = {
      ...this.users[index],
      ...updateData,
      updatedAt: new Date().toISOString()
    };
    
    this.users[index] = updatedUser;
    
    return {
      ...updatedUser,
      password: undefined
    };
  }

  // 删除用户
  async deleteUser(id) {
    await this._delay();
    
    const index = this.users.findIndex(user => user.id === id);
    if (index === -1) {
      throw new Error(`User with id ${id} not found`);
    }
    
    // 不允许删除管理员
    if (this.users[index].role === 'admin') {
      throw new Error('不能删除管理员用户');
    }
    
    this.users.splice(index, 1);
    return { success: true, id };
  }

  // 更新用户状态
  async updateUserStatus(id, status) {
    await this._delay();
    
    return this.updateUser(id, { status });
  }

  // 重置用户密码
  async resetPassword(id, newPassword) {
    await this._delay();
    
    const user = await this.updateUser(id, { 
      password: newPassword,
      passwordChangedAt: new Date().toISOString()
    });
    
    return {
      success: true,
      message: '密码重置成功',
      userId: id
    };
  }

  // 更新用户偏好设置
  async updateUserPreferences(id, preferences) {
    await this._delay();
    
    const index = this.users.findIndex(user => user.id === id);
    if (index === -1) {
      throw new Error(`User with id ${id} not found`);
    }
    
    const updatedPreferences = {
      ...this.users[index].preferences,
      ...preferences
    };
    
    return this.updateUser(id, { preferences: updatedPreferences });
  }

  // 获取用户统计信息
  async getUserStats() {
    await this._delay();
    
    const stats = {
      total: this.users.length,
      active: this.users.filter(u => u.status === 'active').length,
      inactive: this.users.filter(u => u.status === 'inactive').length,
      pending: this.users.filter(u => u.status === 'pending').length,
      roleDistribution: {
        admin: this.users.filter(u => u.role === 'admin').length,
        developer: this.users.filter(u => u.role === 'developer').length,
        analyst: this.users.filter(u => u.role === 'analyst').length,
        viewer: this.users.filter(u => u.role === 'viewer').length,
        guest: this.users.filter(u => u.role === 'guest').length
      },
      departmentDistribution: {},
      totalLogins: this.users.reduce((sum, u) => sum + u.loginCount, 0),
      avgLoginsPerUser: this.users.reduce((sum, u) => sum + u.loginCount, 0) / this.users.length
    };
    
    // 计算部门分布
    this.users.forEach(user => {
      const dept = user.department;
      stats.departmentDistribution[dept] = (stats.departmentDistribution[dept] || 0) + 1;
    });
    
    return stats;
  }

  // 搜索用户
  async searchUsers(query, filters = {}) {
    await this._delay();
    
    return this.getUsers({
      search: query,
      ...filters
    });
  }
}

// 导出单例实例
export const userMockService = new UserMockService();

// 导出默认实例
export default userMockService;