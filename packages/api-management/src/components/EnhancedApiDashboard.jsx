import React, { useState, useEffect } from 'react';
import {
  Card,
  Row,
  Col,
  Statistic,
  Table,
  Tag,
  Button,
  Input,
  Select,
  Space,
  Tooltip,
  Progress,
  Avatar,
  Typography,
  Divider,
  Badge,
  Empty,
  Spin,
  Modal,
  Form,
  message
} from 'antd';
import {
  ApiOutlined,
  RocketOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  ExclamationCircleOutlined,
  SearchOutlined,
  PlusOutlined,
  ReloadOutlined,
  BarChartOutlined,
  ThunderboltOutlined,
  GlobalOutlined,
  UserOutlined,
  EditOutlined,
  DeleteOutlined,
  PlayCircleOutlined,
  EyeOutlined,
  SettingOutlined,
  TrophyOutlined,
  FireOutlined,
  StarOutlined
} from '@ant-design/icons';
import { useDispatch, useSelector } from 'react-redux';
import { fetchApis, createApi, updateApi, deleteApi, publishApi, testApi } from '../slices/apiBackendSlice';
import { modeConfig } from '@api-build-example/config-utils/modeConfig';

const { Title, Text, Paragraph } = Typography;
const { Search } = Input;
const { Option } = Select;

// API状态配置
const API_STATUS_CONFIG = {
  published: {
    color: 'success',
    icon: <CheckCircleOutlined />,
    text: '已发布',
    bgColor: '#f6ffed',
    borderColor: '#b7eb8f'
  },
  draft: {
    color: 'default',
    icon: <ClockCircleOutlined />,
    text: '草稿',
    bgColor: '#fafafa',
    borderColor: '#d9d9d9'
  },
  approved: {
    color: 'processing',
    icon: <RocketOutlined />,
    text: '已审核',
    bgColor: '#e6f7ff',
    borderColor: '#91d5ff'
  },
  rejected: {
    color: 'error',
    icon: <ExclamationCircleOutlined />,
    text: '已拒绝',
    bgColor: '#fff2f0',
    borderColor: '#ffccc7'
  }
};

// API类型配置
const API_TYPE_CONFIG = {
  lowcode_db: {
    color: 'blue',
    text: '低代码数据库',
    icon: '🗄️'
  },
  lowcode_ds: {
    color: 'green',
    text: '低代码数据源',
    icon: '🔗'
  },
  uploaded: {
    color: 'orange',
    text: '上传文件',
    icon: '📁'
  }
};

const EnhancedApiDashboard = () => {
  const dispatch = useDispatch();
  const { apis = [], loading = false, stats = {} } = useSelector(state => state.apiBackend || {});
  
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [sortBy, setSortBy] = useState('updatedAt');
  const [sortOrder, setSortOrder] = useState('desc');
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingApi, setEditingApi] = useState(null);
  const [form] = Form.useForm();

  useEffect(() => {
    // 加载API列表
    dispatch(fetchApis({
      search: searchText,
      status: statusFilter === 'all' ? undefined : statusFilter,
      type: typeFilter === 'all' ? undefined : typeFilter,
      sortBy,
      sortOrder
    }));
  }, [dispatch, searchText, statusFilter, typeFilter, sortBy, sortOrder]);

  const handleSearch = (value) => {
    setSearchText(value);
  };

  const handleRefresh = () => {
    dispatch(fetchApis({
      search: searchText,
      status: statusFilter === 'all' ? undefined : statusFilter,
      type: typeFilter === 'all' ? undefined : typeFilter,
      sortBy,
      sortOrder
    }));
    message.success('数据已刷新');
  };

  const handleCreateApi = () => {
    setEditingApi(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEditApi = (api) => {
    setEditingApi(api);
    form.setFieldsValue(api);
    setIsModalVisible(true);
  };

  const handleDeleteApi = (apiId) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除这个API吗？此操作不可恢复。',
      okText: '删除',
      okType: 'danger',
      cancelText: '取消',
      onOk: () => {
        dispatch(deleteApi(apiId));
        message.success('API已删除');
      }
    });
  };

  const handleTestApi = (api) => {
    dispatch(testApi(api.id));
    message.info('正在测试API...');
  };

  const handleModalOk = () => {
    form.validateFields().then(values => {
      if (editingApi) {
        dispatch(updateApi({ ...editingApi, ...values }));
        message.success('API已更新');
      } else {
        dispatch(createApi(values));
        message.success('API已创建');
      }
      setIsModalVisible(false);
      form.resetFields();
    });
  };

  const handleModalCancel = () => {
    setIsModalVisible(false);
    form.resetFields();
  };

  // 表格列配置
  const columns = [
    {
      title: 'API信息',
      dataIndex: 'name',
      key: 'name',
      width: 280,
      render: (name, record) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              background: `linear-gradient(135deg, ${API_TYPE_CONFIG[record.type]?.color || '#1890ff'}20, ${API_TYPE_CONFIG[record.type]?.color || '#1890ff'}40)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px',
              border: `2px solid ${API_TYPE_CONFIG[record.type]?.color || '#1890ff'}30`
            }}
          >
            {API_TYPE_CONFIG[record.type]?.icon || '🔧'}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <Text strong style={{ fontSize: '16px', color: '#262626' }}>{name}</Text>
              {record.isHot && <FireOutlined style={{ color: '#ff4d4f' }} />}
              {record.isRecommended && <StarOutlined style={{ color: '#faad14' }} />}
            </div>
            <Text type="secondary" style={{ fontSize: '12px', display: 'block', marginBottom: '4px' }}>
              {record.description || '暂无描述'}
            </Text>
            <div style={{ display: 'flex', gap: '4px' }}>
              <Tag 
                color={API_TYPE_CONFIG[record.type]?.color} 
                style={{ 
                  fontSize: '11px', 
                  padding: '2px 6px',
                  borderRadius: '4px',
                  border: 'none'
                }}
              >
                {API_TYPE_CONFIG[record.type]?.text}
              </Tag>
              <Tag color="blue" style={{ fontSize: '11px', padding: '2px 6px', borderRadius: '4px' }}>
                v{record.version || '1.0.0'}
              </Tag>
            </div>
          </div>
        </div>
      )
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (status) => {
        const config = API_STATUS_CONFIG[status] || API_STATUS_CONFIG.draft;
        return (
          <div
            style={{
              padding: '8px 12px',
              borderRadius: '8px',
              background: config.bgColor,
              border: `1px solid ${config.borderColor}`,
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              width: 'fit-content'
            }}
          >
            {config.icon}
            <Text style={{ fontSize: '12px', fontWeight: '500' }}>{config.text}</Text>
          </div>
        );
      }
    },
    {
      title: '性能指标',
      key: 'performance',
      width: 180,
      render: (_, record) => {
        const responseTime = record.avgResponseTime || Math.floor(Math.random() * 500) + 50;
        const successRate = record.successRate || (Math.random() * 20 + 80).toFixed(1);
        const calls = record.totalCalls || Math.floor(Math.random() * 10000);
        
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ThunderboltOutlined style={{ color: '#722ed1', fontSize: '14px' }} />
              <Text style={{ fontSize: '12px' }}>响应时间: {responseTime}ms</Text>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <TrophyOutlined style={{ color: '#52c41a', fontSize: '14px' }} />
              <Text style={{ fontSize: '12px' }}>成功率: {successRate}%</Text>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <BarChartOutlined style={{ color: '#1890ff', fontSize: '14px' }} />
              <Text style={{ fontSize: '12px' }}>调用: {calls.toLocaleString()}次</Text>
            </div>
          </div>
        );
      }
    },
    {
      title: '作者',
      dataIndex: 'author',
      key: 'author',
      width: 120,
      render: (author) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Avatar 
            size={32} 
            style={{ 
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              border: '2px solid #f0f0f0'
            }}
          >
            {author?.charAt(0)?.toUpperCase() || 'U'}
          </Avatar>
          <div>
            <Text style={{ fontSize: '13px', fontWeight: '500' }}>{author || '未知'}</Text>
            <br />
            <Text type="secondary" style={{ fontSize: '11px' }}>开发者</Text>
          </div>
        </div>
      )
    },
    {
      title: '更新时间',
      dataIndex: 'updatedAt',
      key: 'updatedAt',
      width: 120,
      render: (date) => (
        <div style={{ textAlign: 'center' }}>
          <Text style={{ fontSize: '13px', color: '#262626', display: 'block' }}>
            {new Date(date).toLocaleDateString('zh-CN')}
          </Text>
          <Text type="secondary" style={{ fontSize: '11px' }}>
            {new Date(date).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}
          </Text>
        </div>
      )
    },
    {
      title: '操作',
      key: 'actions',
      width: 160,
      render: (_, record) => (
        <Space size="small">
          <Tooltip title="查看详情">
            <Button 
              type="text" 
              size="small" 
              icon={<EyeOutlined />}
              style={{ 
                color: '#1890ff',
                borderRadius: '6px',
                padding: '4px 8px'
              }}
            />
          </Tooltip>
          <Tooltip title="编辑API">
            <Button 
              type="text" 
              size="small" 
              icon={<EditOutlined />}
              onClick={() => handleEditApi(record)}
              style={{ 
                color: '#52c41a',
                borderRadius: '6px',
                padding: '4px 8px'
              }}
            />
          </Tooltip>
          <Tooltip title="测试API">
            <Button 
              type="text" 
              size="small" 
              icon={<PlayCircleOutlined />}
              onClick={() => handleTestApi(record)}
              style={{ 
                color: '#722ed1',
                borderRadius: '6px',
                padding: '4px 8px'
              }}
            />
          </Tooltip>
          <Tooltip title="删除API">
            <Button 
              type="text" 
              size="small" 
              icon={<DeleteOutlined />}
              onClick={() => handleDeleteApi(record.id)}
              style={{ 
                color: '#ff4d4f',
                borderRadius: '6px',
                padding: '4px 8px'
              }}
            />
          </Tooltip>
        </Space>
      )
    }
  ];

  // 统计卡片数据
  const statisticsData = [
    {
      title: 'API总数',
      value: stats?.total || 0,
      icon: <ApiOutlined />,
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      change: '+12%',
      changeType: 'increase'
    },
    {
      title: '已发布',
      value: stats?.published || 0,
      icon: <CheckCircleOutlined />,
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      change: '+8%',
      changeType: 'increase'
    },
    {
      title: '草稿',
      value: stats?.draft || 0,
      icon: <ClockCircleOutlined />,
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      change: '-3%',
      changeType: 'decrease'
    },
    {
      title: '总调用次数',
      value: stats?.totalCalls || 0,
      icon: <ThunderboltOutlined />,
      gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      suffix: '次',
      change: '+25%',
      changeType: 'increase'
    }
  ];

  const rowSelection = {
    selectedRowKeys,
    onChange: setSelectedRowKeys,
  };

  return (
    <div 
      style={{ 
        padding: '24px', 
        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
        minHeight: '100vh'
      }}
    >
      {/* 页面标题 */}
      <div style={{ marginBottom: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <Title 
              level={2} 
              style={{ 
                margin: 0, 
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontSize: '32px',
                fontWeight: 'bold'
              }}
            >
              <ApiOutlined style={{ marginRight: '12px', color: '#667eea' }} />
              API管理中心
            </Title>
            <Paragraph style={{ margin: '8px 0 0 0', fontSize: '16px', color: '#666' }}>
              管理和监控您的API服务 • 当前模式: 
              <Tag 
                color={modeConfig.isMock ? 'orange' : 'green'}
                style={{ 
                  marginLeft: '8px',
                  padding: '4px 12px',
                  borderRadius: '16px',
                  fontSize: '12px',
                  fontWeight: '500'
                }}
              >
                {modeConfig.isMock ? '🧪 Mock模式' : '🚀 API模式'}
              </Tag>
            </Paragraph>
          </div>
          <Button
            type="primary"
            size="large"
            icon={<PlusOutlined />}
            onClick={handleCreateApi}
            style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              border: 'none',
              borderRadius: '12px',
              padding: '8px 24px',
              height: '48px',
              fontSize: '16px',
              fontWeight: '500',
              boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)'
            }}
          >
            创建API
          </Button>
        </div>
      </div>

      {/* 统计卡片 */}
      <Row gutter={[24, 24]} style={{ marginBottom: '32px' }}>
        {statisticsData.map((item, index) => (
          <Col xs={24} sm={12} md={6} key={index}>
            <Card
              style={{
                borderRadius: '16px',
                border: 'none',
                background: 'rgba(255, 255, 255, 0.9)',
                backdropFilter: 'blur(10px)',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                overflow: 'hidden',
                position: 'relative'
              }}
              bodyStyle={{ padding: '24px' }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '4px',
                  background: item.gradient
                }}
              />
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ flex: 1 }}>
                  <Text style={{ color: '#666', fontSize: '14px', display: 'block', marginBottom: '8px' }}>
                    {item.title}
                  </Text>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                    <Text style={{ fontSize: '28px', fontWeight: 'bold', color: '#262626' }}>
                      {typeof item.value === 'number' ? item.value.toLocaleString() : item.value}
                    </Text>
                    {item.suffix && (
                      <Text style={{ fontSize: '14px', color: '#666' }}>{item.suffix}</Text>
                    )}
                  </div>
                  {item.change && (
                    <Text 
                      style={{ 
                        fontSize: '12px', 
                        color: item.changeType === 'increase' ? '#52c41a' : '#ff4d4f',
                        marginTop: '4px',
                        display: 'block'
                      }}
                    >
                      {item.change} 较上周
                    </Text>
                  )}
                </div>
                <div
                  style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '16px',
                    background: item.gradient,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '24px',
                    color: 'white',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'
                  }}
                >
                  {item.icon}
                </div>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      {/* 操作栏 */}
      <Card
        style={{
          marginBottom: '24px',
          borderRadius: '16px',
          border: 'none',
          background: 'rgba(255, 255, 255, 0.9)',
          backdropFilter: 'blur(10px)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
        }}
        bodyStyle={{ padding: '20px 24px' }}
      >
        <Row justify="space-between" align="middle">
          <Col>
            <Space size="large">
              <Search
                placeholder="🔍 搜索API名称、描述或标签"
                allowClear
                style={{ width: 320 }}
                onSearch={handleSearch}
                size="large"
                enterButton={
                  <Button 
                    type="primary" 
                    style={{
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      border: 'none'
                    }}
                  >
                    <SearchOutlined />
                  </Button>
                }
              />
              <Select
                value={statusFilter}
                onChange={setStatusFilter}
                style={{ width: 140 }}
                size="large"
              >
                <Option value="all">📋 全部状态</Option>
                <Option value="published">✅ 已发布</Option>
                <Option value="draft">📝 草稿</Option>
                <Option value="approved">🚀 已审核</Option>
                <Option value="rejected">❌ 已拒绝</Option>
              </Select>
              <Select
                value={typeFilter}
                onChange={setTypeFilter}
                style={{ width: 160 }}
                size="large"
              >
                <Option value="all">🔧 全部类型</Option>
                <Option value="lowcode_db">🗄️ 低代码数据库</Option>
                <Option value="lowcode_ds">🔗  低代码数据源</Option>
                <Option value="uploaded">📁 上传文件</Option>
              </Select>
            </Space>
          </Col>
          <Col>
            <Space>
              <Button
                icon={<ReloadOutlined />}
                onClick={handleRefresh}
                size="large"
                style={{
                  borderRadius: '8px',
                  border: '1px solid #d9d9d9'
                }}
              >
                刷新
              </Button>
              <Button
                icon={<SettingOutlined />}
                size="large"
                style={{
                  borderRadius: '8px',
                  border: '1px solid #d9d9d9'
                }}
              >
                设置
              </Button>
            </Space>
          </Col>
        </Row>
      </Card>

      {/* API列表 */}
      <Card
        style={{
          borderRadius: '16px',
          border: 'none',
          background: 'rgba(255, 255, 255, 0.9)',
          backdropFilter: 'blur(10px)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
        }}
        bodyStyle={{ padding: '0' }}
      >
        <Table
          columns={columns}
          dataSource={apis}
          rowKey="id"
          loading={loading}
          rowSelection={rowSelection}
          pagination={{
            total: apis.length,
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => `第 ${range[0]}-${range[1]} 条，共 ${total} 条`,
            style: { padding: '16px 24px' }
          }}
          scroll={{ x: 1200 }}
          style={{
            borderRadius: '16px',
            overflow: 'hidden'
          }}
          locale={{
            emptyText: (
              <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                description="暂无API数据"
                style={{ padding: '48px 0' }}
              >
                <Button 
                  type="primary" 
                  icon={<PlusOutlined />}
                  onClick={handleCreateApi}
                  style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    border: 'none',
                    borderRadius: '8px'
                  }}
                >
                  创建第一个API
                </Button>
              </Empty>
            )
          }}
        />
      </Card>

      {/* 创建/编辑API模态框 */}
      <Modal
        title={
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ApiOutlined style={{ color: '#667eea' }} />
            {editingApi ? '编辑API' : '创建新API'}
          </div>
        }
        open={isModalVisible}
        onOk={handleModalOk}
        onCancel={handleModalCancel}
        width={600}
        okText={editingApi ? '更新' : '创建'}
        cancelText="取消"
        style={{ top: 20 }}
      >
        <Form
          form={form}
          layout="vertical"
          style={{ marginTop: '20px' }}
        >
          <Form.Item
            name="name"
            label="API名称"
            rules={[{ required: true, message: '请输入API名称' }]}
          >
            <Input placeholder="请输入API名称" size="large" />
          </Form.Item>
          <Form.Item
            name="description"
            label="API描述"
            rules={[{ required: true, message: '请输入API描述' }]}
          >
            <Input.TextArea placeholder="请输入API描述" rows={3} />
          </Form.Item>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="type"
                label="API类型"
                rules={[{ required: true, message: '请选择API类型' }]}
              >
                <Select placeholder="请选择API类型" size="large">
                  <Option value="lowcode_db">🗄️ 低代码数据库</Option>
                  <Option value="lowcode_ds">🔗  低代码数据源</Option>
                  <Option value="uploaded">📁 上传文件</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="status"
                label="状态"
                rules={[{ required: true, message: '请选择状态' }]}
              >
                <Select placeholder="请选择状态" size="large">
                  <Option value="draft">📝 草稿</Option>
                  <Option value="approved">🚀 已审核</Option>
                  <Option value="published">✅ 已发布</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>
    </div>
  );
};

export default EnhancedApiDashboard;