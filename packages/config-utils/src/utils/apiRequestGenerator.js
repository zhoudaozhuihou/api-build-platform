import httpClient from '@api-build-example/shared-ui/api/httpClient.js';

/**
 * 根据API配置生成API请求函数
 * @param {Object} apiConfig - API配置对象，包含来自ApiBuilderService的配置
 * @returns {Function} 一个用于发送请求的函数
 */
export const generateApiRequestFunction = (apiConfig) => {
  const { name, type, mainTable, sqlQuery, parameters = [] } = apiConfig;
  
  // 确定HTTP方法
  const method = type === 'query' ? 'GET' : 'POST';
  
  // 生成API路径
  let path = `/api/v1/generated/${mainTable}`;
  if (name) {
    // 将API名称转换为URL友好的格式
    const urlFriendlyName = name.toLowerCase().replace(/\s+/g, '-');
    path = `/api/v1/generated/${urlFriendlyName}`;
  }
  
  /**
   * 生成的API请求函数
   * @param {Object} params - 请求参数
   * @param {Object} options - 请求选项
   * @returns {Promise} 请求Promise
   */
  return async (params = {}, options = {}) => {
    try {
      if (method === 'GET') {
        return httpClient.get(path, { params, ...options });
      } else {
        return httpClient.post(path, params, options);
      }
    } catch (error) {
      console.error(`API请求失败 (${name}):`, error);
      throw error;
    }
  };
};

export const generateApiUsageExample = (apiConfig) => {
  const { name, type, parameters = [] } = apiConfig;
  const camelCaseName = name.toLowerCase()
    .replace(/[-_\s]+(.)?/g, (_, c) => c ? c.toUpperCase() : '');
  const paramExamples = {};
  parameters.forEach(param => {
    switch(param.type) {
      case 'string':
        paramExamples[param.name] = `'${param.defaultValue || 'example'}'`;
        break;
      case 'integer':
      case 'number':
        paramExamples[param.name] = param.defaultValue || 1;
        break;
      case 'boolean':
        paramExamples[param.name] = param.defaultValue || false;
        break;
      default:
        paramExamples[param.name] = param.defaultValue || null;
    }
  });
  const exampleCode = `
// 导入API
import { ${camelCaseName}Api } from './api';

// 示例用法
async function example() {
  try {
    const params = ${JSON.stringify(paramExamples, null, 2)};
    const result = await ${camelCaseName}Api(params);
    console.log('API返回结果:', result);
    ${type === 'query' ? '// 遍历查询结果\nresult.data.forEach(item => {\n  console.log(item);\n});' : '// 使用插入的ID\nconst insertedId = result.id;\nconsole.log(\'插入的ID:\', insertedId);'}
  } catch (error) {
    console.error('API调用失败:', error);
  }
}
`;
  return exampleCode;
};

export default {
  generateApiRequestFunction,
  generateApiUsageExample
};