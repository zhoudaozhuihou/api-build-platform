// 数据集管理模块的Mock实现

// Mock数据
const mockDatasets = [
  {
    id: 'dataset_001',
    name: '用户行为数据集',
    description: '包含用户在平台上的各种行为数据，如点击、浏览、购买等',
    type: 'csv',
    size: 15728640, // 15MB
    recordCount: 50000,
    status: 'active',
    visibility: 'public',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-15T10:30:00Z',
    author: 'data_analyst',
    tags: ['用户行为', '分析', '电商'],
    schema: [
      { name: 'user_id', type: 'string', description: '用户ID' },
      { name: 'action', type: 'string', description: '行为类型' },
      { name: 'timestamp', type: 'datetime', description: '时间戳' },
      { name: 'product_id', type: 'string', description: '产品ID' },
      { name: 'session_id', type: 'string', description: '会话ID' }
    ],
    downloadCount: 125,
    viewCount: 890,
    metadata: {
      source: '用户行为日志',
      collection_method: '自动采集',
      update_frequency: '每日',
      quality_score: 95
    }
  },
  {
    id: 'dataset_002',
    name: '产品销售数据',
    description: '电商平台产品销售的历史数据，包含价格、销量、评分等信息',
    type: 'json',
    size: 8388608, // 8MB
    recordCount: 25000,
    status: 'active',
    visibility: 'private',
    createdAt: '2024-01-05T00:00:00Z',
    updatedAt: '2024-01-20T14:20:00Z',
    author: 'sales_team',
    tags: ['销售数据', '产品', '电商', '分析'],
    schema: [
      { name: 'product_id', type: 'string', description: '产品ID' },
      { name: 'product_name', type: 'string', description: '产品名称' },
      { name: 'category', type: 'string', description: '产品类别' },
      { name: 'price', type: 'number', description: '价格' },
      { name: 'sales_count', type: 'integer', description: '销售数量' },
      { name: 'rating', type: 'number', description: '评分' }
    ],
    downloadCount: 67,
    viewCount: 432,
    metadata: {
      source: '销售系统',
      collection_method: '数据库导出',
      update_frequency: '每周',
      quality_score: 88
    }
  },
  {
    id: 'dataset_003',
    name: '客户反馈数据',
    description: '客户对产品和服务的反馈数据，包含评论、评分、建议等',
    type: 'xlsx',
    size: 5242880, // 5MB
    recordCount: 12000,
    status: 'processing',
    visibility: 'internal',
    createdAt: '2024-01-10T00:00:00Z',
    updatedAt: '2024-01-22T09:15:00Z',
    author: 'customer_service',
    tags: ['客户反馈', '评论', '满意度'],
    schema: [
      { name: 'feedback_id', type: 'string', description: '反馈ID' },
      { name: 'customer_id', type: 'string', description: '客户ID' },
      { name: 'product_id', type: 'string', description: '产品ID' },
      { name: 'rating', type: 'integer', description: '评分(1-5)' },
      { name: 'comment', type: 'text', description: '评论内容' },
      { name: 'sentiment', type: 'string', description: '情感倾向' }
    ],
    downloadCount: 23,
    viewCount: 156,
    metadata: {
      source: '客服系统',
      collection_method: '用户提交',
      update_frequency: '实时',
      quality_score: 92
    }
  },
  {
    id: 'dataset_004',
    name: '市场趋势数据',
    description: '行业市场趋势和竞争对手分析数据',
    type: 'csv',
    size: 12582912, // 12MB
    recordCount: 35000,
    status: 'archived',
    visibility: 'public',
    createdAt: '2023-12-01T00:00:00Z',
    updatedAt: '2023-12-31T23:59:59Z',
    author: 'market_research',
    tags: ['市场趋势', '竞争分析', '行业数据'],
    schema: [
      { name: 'date', type: 'date', description: '日期' },
      { name: 'market_segment', type: 'string', description: '市场细分' },
      { name: 'trend_score', type: 'number', description: '趋势评分' },
      { name: 'competitor_count', type: 'integer', description: '竞争对手数量' },
      { name: 'market_share', type: 'number', description: '市场份额' }
    ],
    downloadCount: 89,
    viewCount: 234,
    metadata: {
      source: '市场调研',
      collection_method: '第三方数据',
      update_frequency: '月度',
      quality_score: 85
    }
  }
];

// Mock服务类
export class DatasetMockService {
  constructor() {
    this.datasets = [...mockDatasets];
    this.delay = 150; // 模拟网络延迟
  }

  // 模拟延迟
  async _delay() {
    return new Promise(resolve => setTimeout(resolve, this.delay));
  }

  // 生成ID
  _generateId() {
    return `dataset_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  // 格式化文件大小
  _formatFileSize(bytes) {
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    if (bytes === 0) return '0 Bytes';
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
  }

  // 获取数据集列表
  async getDatasets(params = {}) {
    await this._delay();
    
    let filteredDatasets = [...this.datasets];
    
    // 搜索过滤
    if (params.search) {
      const searchTerm = params.search.toLowerCase();
      filteredDatasets = filteredDatasets.filter(dataset => 
        dataset.name.toLowerCase().includes(searchTerm) ||
        dataset.description.toLowerCase().includes(searchTerm) ||
        dataset.tags.some(tag => tag.toLowerCase().includes(searchTerm))
      );
    }
    
    // 状态过滤
    if (params.status) {
      filteredDatasets = filteredDatasets.filter(dataset => dataset.status === params.status);
    }
    
    // 类型过滤
    if (params.type) {
      filteredDatasets = filteredDatasets.filter(dataset => dataset.type === params.type);
    }
    
    // 可见性过滤
    if (params.visibility) {
      filteredDatasets = filteredDatasets.filter(dataset => dataset.visibility === params.visibility);
    }
    
    // 排序
    if (params.sortBy) {
      const sortField = params.sortBy;
      const sortOrder = params.sortOrder === 'desc' ? -1 : 1;
      
      filteredDatasets.sort((a, b) => {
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
    
    const paginatedDatasets = filteredDatasets.slice(startIndex, endIndex);
    
    return {
      data: paginatedDatasets.map(dataset => ({
        ...dataset,
        formattedSize: this._formatFileSize(dataset.size)
      })),
      pagination: {
        page,
        limit,
        total: filteredDatasets.length,
        totalPages: Math.ceil(filteredDatasets.length / limit)
      }
    };
  }

  // 获取数据集详情
  async getDatasetById(id) {
    await this._delay();
    
    const dataset = this.datasets.find(dataset => dataset.id === id);
    if (!dataset) {
      throw new Error(`Dataset with id ${id} not found`);
    }
    
    return {
      ...dataset,
      formattedSize: this._formatFileSize(dataset.size)
    };
  }

  // 上传数据集
  async uploadDataset(datasetData, file = null) {
    await this._delay();
    
    // 模拟文件上传处理
    const fileSize = file ? file.size : Math.floor(Math.random() * 10000000) + 1000000;
    const recordCount = Math.floor(fileSize / 100); // 估算记录数
    
    const newDataset = {
      id: this._generateId(),
      ...datasetData,
      size: fileSize,
      recordCount,
      status: 'processing',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      downloadCount: 0,
      viewCount: 0,
      metadata: {
        source: '用户上传',
        collection_method: '文件上传',
        update_frequency: '手动',
        quality_score: Math.floor(Math.random() * 20) + 80 // 80-100
      }
    };
    
    this.datasets.unshift(newDataset);
    
    // 模拟处理完成
    setTimeout(() => {
      const index = this.datasets.findIndex(d => d.id === newDataset.id);
      if (index !== -1) {
        this.datasets[index].status = 'active';
      }
    }, 3000);
    
    return newDataset;
  }

  // 更新数据集
  async updateDataset(id, updateData) {
    await this._delay();
    
    const index = this.datasets.findIndex(dataset => dataset.id === id);
    if (index === -1) {
      throw new Error(`Dataset with id ${id} not found`);
    }
    
    const updatedDataset = {
      ...this.datasets[index],
      ...updateData,
      updatedAt: new Date().toISOString()
    };
    
    this.datasets[index] = updatedDataset;
    return updatedDataset;
  }

  // 删除数据集
  async deleteDataset(id) {
    await this._delay();
    
    const index = this.datasets.findIndex(dataset => dataset.id === id);
    if (index === -1) {
      throw new Error(`Dataset with id ${id} not found`);
    }
    
    this.datasets.splice(index, 1);
    return { success: true, id };
  }

  // 下载数据集
  async downloadDataset(id) {
    await this._delay();
    
    const dataset = this.datasets.find(dataset => dataset.id === id);
    if (!dataset) {
      throw new Error(`Dataset with id ${id} not found`);
    }
    
    // 增加下载计数
    dataset.downloadCount += 1;
    
    // 模拟下载链接
    const downloadUrl = `https://mock-storage.example.com/datasets/${id}/download?token=${Date.now()}`;
    
    return {
      downloadUrl,
      filename: `${dataset.name.replace(/\s+/g, '_')}.${dataset.type}`,
      size: dataset.size,
      expiresAt: new Date(Date.now() + 3600000).toISOString() // 1小时后过期
    };
  }

  // 预览数据集
  async previewDataset(id, params = {}) {
    await this._delay();
    
    const dataset = this.datasets.find(dataset => dataset.id === id);
    if (!dataset) {
      throw new Error(`Dataset with id ${id} not found`);
    }
    
    // 增加查看计数
    dataset.viewCount += 1;
    
    // 生成模拟预览数据
    const limit = parseInt(params.limit) || 10;
    const previewData = [];
    
    for (let i = 0; i < Math.min(limit, 20); i++) {
      const row = {};
      dataset.schema.forEach(field => {
        switch (field.type) {
          case 'string':
            row[field.name] = `sample_${field.name}_${i + 1}`;
            break;
          case 'integer':
            row[field.name] = Math.floor(Math.random() * 1000) + 1;
            break;
          case 'number':
            row[field.name] = Math.round((Math.random() * 100) * 100) / 100;
            break;
          case 'datetime':
            row[field.name] = new Date(Date.now() - Math.random() * 86400000 * 30).toISOString();
            break;
          case 'date':
            row[field.name] = new Date(Date.now() - Math.random() * 86400000 * 30).toISOString().split('T')[0];
            break;
          case 'text':
            row[field.name] = `这是一段示例文本内容 ${i + 1}`;
            break;
          default:
            row[field.name] = `value_${i + 1}`;
        }
      });
      previewData.push(row);
    }
    
    return {
      data: previewData,
      schema: dataset.schema,
      totalRecords: dataset.recordCount,
      previewRecords: previewData.length
    };
  }

  // 获取数据集统计信息
  async getDatasetStats() {
    await this._delay();
    
    const stats = {
      total: this.datasets.length,
      active: this.datasets.filter(d => d.status === 'active').length,
      processing: this.datasets.filter(d => d.status === 'processing').length,
      archived: this.datasets.filter(d => d.status === 'archived').length,
      totalSize: this.datasets.reduce((sum, d) => sum + d.size, 0),
      totalRecords: this.datasets.reduce((sum, d) => sum + d.recordCount, 0),
      totalDownloads: this.datasets.reduce((sum, d) => sum + d.downloadCount, 0),
      avgQualityScore: this.datasets.reduce((sum, d) => sum + (d.metadata?.quality_score || 0), 0) / this.datasets.length,
      typeDistribution: {
        csv: this.datasets.filter(d => d.type === 'csv').length,
        json: this.datasets.filter(d => d.type === 'json').length,
        xlsx: this.datasets.filter(d => d.type === 'xlsx').length,
        xml: this.datasets.filter(d => d.type === 'xml').length
      }
    };
    
    return {
      ...stats,
      formattedTotalSize: this._formatFileSize(stats.totalSize)
    };
  }

  // 搜索数据集
  async searchDatasets(query, filters = {}) {
    await this._delay();
    
    return this.getDatasets({
      search: query,
      ...filters
    });
  }
}

// 导出单例实例
export const datasetMockService = new DatasetMockService();

// 导出默认实例
export default datasetMockService;