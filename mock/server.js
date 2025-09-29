const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const jwt = require('jsonwebtoken');
const config = require('../mock.config.js');

const app = express();
const PORT = config.server.port || 3333;
const DB_FILE = path.join(__dirname, 'db.json');

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 日志中间件
app.use((req, res, next) => {
  if (config.logging.enabled) {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  }
  next();
});

// 延迟中间件（模拟网络延迟）
app.use((req, res, next) => {
  setTimeout(next, config.server.delay || 0);
});

// 读取数据库
function readDB() {
  try {
    const data = fs.readFileSync(DB_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading database:', error);
    return {};
  }
}

// 写入数据库
function writeDB(data) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
    return true;
  } catch (error) {
    console.error('Error writing database:', error);
    return false;
  }
}

// JWT认证中间件
function authenticateToken(req, res, next) {
  if (!config.auth.enabled) {
    return next();
  }

  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, config.auth.secretKey, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid token' });
    }
    req.user = user;
    next();
  });
}

// 认证路由
app.post('/api/v1/auth/login', (req, res) => {
  const { username, password } = req.body;
  const db = readDB();
  
  // 简单的用户验证（实际项目中应该使用加密密码）
  const user = db.users.find(u => u.username === username);
  
  if (!user || password !== 'password') {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const token = jwt.sign(
    { id: user.id, username: user.username, role: user.role },
    config.auth.secretKey,
    { expiresIn: config.auth.tokenExpiry }
  );

  res.json({
    token,
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role
    }
  });
});

// 用户管理路由
app.get('/api/v1/users', authenticateToken, (req, res) => {
  const db = readDB();
  const { page = 1, limit = 10 } = req.query;
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + parseInt(limit);
  
  const users = db.users.slice(startIndex, endIndex);
  
  res.json({
    data: users,
    pagination: {
      page: parseInt(page),
      limit: parseInt(limit),
      total: db.users.length,
      totalPages: Math.ceil(db.users.length / limit)
    }
  });
});

app.post('/api/v1/users', authenticateToken, (req, res) => {
  const db = readDB();
  const newUser = {
    id: `user_${Date.now()}`,
    ...req.body,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  db.users.push(newUser);
  writeDB(db);
  
  res.status(201).json(newUser);
});

// API管理路由
app.get('/api/v1/apis', authenticateToken, (req, res) => {
  const db = readDB();
  res.json({ data: db.apis });
});

app.post('/api/v1/apis', authenticateToken, (req, res) => {
  const db = readDB();
  const newApi = {
    id: `api_${Date.now()}`,
    ...req.body,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  db.apis.push(newApi);
  writeDB(db);
  
  res.status(201).json(newApi);
});

// 新增：更新 API 状态
app.put('/api/v1/apis/:id/status', authenticateToken, (req, res) => {
  const db = readDB();
  const { id } = req.params;
  const { status } = req.body || {};
  const index = (db.apis || []).findIndex(a => a.id === id);
  if (index === -1) {
    return res.status(404).json({ error: 'API not found' });
  }
  const updated = {
    ...db.apis[index],
    status: status || db.apis[index].status,
    updatedAt: new Date().toISOString(),
  };
  db.apis[index] = updated;
  writeDB(db);
  res.json(updated);
});

// 新增：绑定数据集到 API
app.post('/api/v1/apis/:id/bind-dataset', authenticateToken, (req, res) => {
  const db = readDB();
  const { id } = req.params;
  const { datasetId, datasetName } = req.body || {};
  const index = (db.apis || []).findIndex(a => a.id === id);
  if (index === -1) {
    return res.status(404).json({ error: 'API not found' });
  }
  const updated = {
    ...db.apis[index],
    datasetId,
    datasetName,
    isDatasetBound: true,
    type: 'lowcode_ds',
    updatedAt: new Date().toISOString(),
  };
  db.apis[index] = updated;
  writeDB(db);
  res.json(updated);
});

// 数据集管理路由
app.get('/api/v1/datasets', authenticateToken, (req, res) => {
  const db = readDB();
  res.json({ data: db.datasets });
});

app.post('/api/v1/datasets', authenticateToken, (req, res) => {
  const db = readDB();
  const newDataset = {
    id: `dataset_${Date.now()}`,
    ...req.body,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  db.datasets.push(newDataset);
  writeDB(db);
  
  res.status(201).json(newDataset);
});

// 新增：按ID获取数据集
app.get('/api/v1/datasets/:id', authenticateToken, (req, res) => {
  const db = readDB();
  const dataset = (db.datasets || []).find(d => d.id === req.params.id);
  if (!dataset) {
    return res.status(404).json({ error: 'Dataset not found' });
  }
  res.json(dataset);
});

// 新增：更新数据集
app.put('/api/v1/datasets/:id', authenticateToken, (req, res) => {
  const db = readDB();
  const { id } = req.params;
  const index = (db.datasets || []).findIndex(d => d.id === id);
  if (index === -1) {
    return res.status(404).json({ error: 'Dataset not found' });
  }
  const updated = {
    ...db.datasets[index],
    ...req.body,
    updatedAt: new Date().toISOString(),
  };
  db.datasets[index] = updated;
  writeDB(db);
  res.json(updated);
});

// 新增：关联API到数据集
app.post('/api/v1/datasets/:id/link-api', authenticateToken, (req, res) => {
  const db = readDB();
  const { id } = req.params;
  const { apiId } = req.body;
  const index = (db.datasets || []).findIndex(d => d.id === id);
  if (index === -1) {
    return res.status(404).json({ error: 'Dataset not found' });
  }
  const current = db.datasets[index];
  const linkedApis = Array.isArray(current.linkedApis) ? current.linkedApis : [];
  const updated = {
    ...current,
    linkedApis: linkedApis.includes(apiId) ? linkedApis : [...linkedApis, apiId],
    updatedAt: new Date().toISOString(),
  };
  db.datasets[index] = updated;
  writeDB(db);
  res.json(updated);
});

// 确保存在 datasetMappings 列表
function ensureDatasetMappings(db) {
  if (!Array.isArray(db.datasetMappings)) {
    db.datasetMappings = [];
  }
}

// 新增：获取某个数据集的DB表映射
app.get('/api/v1/datasets/:id/mappings', authenticateToken, (req, res) => {
  const db = readDB();
  ensureDatasetMappings(db);
  const { id } = req.params;
  const mappings = db.datasetMappings.filter(m => m.datasetId === id);
  res.json({ data: mappings });
});

// 新增：创建某个数据集的DB表映射
app.post('/api/v1/datasets/:id/mappings', authenticateToken, (req, res) => {
  const db = readDB();
  ensureDatasetMappings(db);
  const { id } = req.params;
  const payload = req.body || {};
  const mapping = {
    id: `mapping_${Date.now()}`,
    datasetId: id,
    dbConnection: payload.dbConnection,
    tableName: payload.tableName,
    fieldMappings: payload.fieldMappings || [],
    queryConditions: payload.queryConditions || [],
    createdAt: new Date().toISOString(),
  };
  db.datasetMappings.push(mapping);
  writeDB(db);
  res.status(201).json(mapping);
});

// 新增：获取所有数据集映射
app.get('/api/v1/datasets/mappings', authenticateToken, (req, res) => {
  const db = readDB();
  ensureDatasetMappings(db);
  res.json({ data: db.datasetMappings });
});

// 连接管理路由
app.get('/api/v1/connections', authenticateToken, (req, res) => {
  const db = readDB();
  res.json({ data: db.connections });
});

// 订阅管理路由
app.get('/api/v1/subscriptions', authenticateToken, (req, res) => {
  const db = readDB();
  const userSubscriptions = db.subscriptions.filter(sub => sub.userId === req.user.id);
  res.json({ data: userSubscriptions });
});

// 通知管理路由
app.get('/api/v1/notifications', authenticateToken, (req, res) => {
  const db = readDB();
  const userNotifications = db.notifications.filter(notif => notif.userId === req.user.id);
  res.json({ data: userNotifications });
});

// 健康检查
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 错误处理中间件
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// 404处理
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`Mock server running on http://localhost:${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
});

module.exports = app;