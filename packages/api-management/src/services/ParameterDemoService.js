// 简单的ParameterDemoService占位符实现
class ParameterDemoService {
  static async getParameters() {
    // 模拟返回参数列表
    return [
      {
        id: 1,
        name: 'userId',
        type: 'number',
        description: '用户ID',
        required: true,
        defaultValue: null
      },
      {
        id: 2,
        name: 'limit',
        type: 'number',
        description: '返回记录数量限制',
        required: false,
        defaultValue: 10
      },
      {
        id: 3,
        name: 'offset',
        type: 'number',
        description: '偏移量',
        required: false,
        defaultValue: 0
      },
      {
        id: 4,
        name: 'search',
        type: 'string',
        description: '搜索关键词',
        required: false,
        defaultValue: ''
      }
    ];
  }

  static async validateParameter(param) {
    // 模拟参数验证
    const errors = [];
    
    if (param.required && !param.value) {
      errors.push(`${param.name} is required`);
    }

    if (param.type === 'number' && isNaN(Number(param.value))) {
      errors.push(`${param.name} must be a number`);
    }

    return {
      valid: errors.length === 0,
      errors
    };
  }

  static async getParameterExamples() {
    // 模拟返回参数示例
    return {
      userId: 123,
      limit: 10,
      offset: 0,
      search: 'example'
    };
  }
}

export default ParameterDemoService;