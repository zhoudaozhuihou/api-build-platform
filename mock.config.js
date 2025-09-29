// Mock配置文件
module.exports = {
  // Mock服务器配置
  server: {
    port: 3333,
    host: 'localhost',
    cors: true,
    delay: 100, // 模拟网络延迟
  },
  
  // API基础路径
  basePath: '/api/v1',
  
  // 数据库配置（用于mock数据持久化）
  database: {
    file: './mock/db.json',
    backup: true,
  },
  
  // 认证配置
  auth: {
    enabled: true,
    tokenExpiry: '24h',
    secretKey: 'mock-secret-key',
  },
  
  // 日志配置
  logging: {
    enabled: true,
    level: 'info',
    file: './mock/logs/mock.log',
  },
  
  // 响应配置
  response: {
    defaultHeaders: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type,Authorization',
    },
  },
};