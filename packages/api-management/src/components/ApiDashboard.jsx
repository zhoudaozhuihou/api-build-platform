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
  Spin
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
  UserOutlined
} from '@ant-design/icons';
import { useDispatch, useSelector } from 'react-redux';
import { fetchApis, createApi, updateApi, deleteApi, publishApi, testApi } from '../slices/apiBackendSlice';
import { modeConfig } from '@api-build-example/config-utils/modeConfig';

const { Title, Text } = Typography;
const { Search } = Input;
const { Option } = Select;

// API状态配置
const API_STATUS_CONFIG = {
  published: {
    color: 'success',
    icon: <CheckCircleOutlined />,
    text: '已发布'
  },
  draft: {
    color: 'default',
    icon: <ClockCircleOutlined />,
    text: '草稿'
  },
  approved: {
    color: 'processing',
    icon: <RocketOutlined />,
    text: '已审核'
  },
  rejected: {
    color: 'error',
    icon: <ExclamationCircleOutlined />,
    text: '已拒绝'
  }
};

// API类型配置
const API_TYPE_CONFIG = {
  lowcode_db: {
    color: 'blue',
    text: '低代码数据库'
  },
  lowcode_ds: {
    color: 'green',
    text: '低代码数据源'
  },
  uploaded: {
    color: 'orange',
    text: '上传文件'
  }
};

const ApiDashboard = () => {
  const dispatch = useDispatch();
  const { apis, loading, stats } = useSelector(state => state.apiBackend || {});
  
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [sortBy, setSortBy] = useState('updatedAt');
  const [sortOrder, setSortOrder] = useState('desc');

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

  // 处理搜索
  const handleSearch = (value) => {
    setSearchText(value);
  };

  // 处理刷新
  const handleRefresh = () => {
    dispatch(fetchApis({
      search: searchText,
      status: statusFilter === 'all' ? undefined : statusFilter,
      type: typeFilter === 'all' ? undefined : typeFilter,
      sortBy,
      sortOrder
    }));
  };

  // 表格列配置
  const columns = [
    {
      title: 'API名称',
      dataIndex: 'name',
      key: 'name',
      width: 200,
      render: (text, record) => (
        <Space>
          <Avatar size="small" icon={<ApiOutlined />} style={{ backgroundColor: '#1890ff' }} />
          <div>
            <div style={{ fontWeight: 500 }}>{text}</div>
            <Text type="secondary" style={{ fontSize: '12px' }}>
              {record.version}
            </Text>
          </div>
        </Space>
      )
    },
    {
      title: '描述',
      dataIndex: 'description',
      key: 'description',
      ellipsis: {
        showTitle: false
      },
      render: (text) => (
        <Tooltip title={text}>
          <Text style={{ color: '#666' }}>{text}</Text>
        </Tooltip>
      )
    },
    {
      title: '类型',
      dataIndex: 'type',
      key: 'type',
      width: 120,
      render: (type) => {
        const config = API_TYPE_CONFIG[type] || { color: 'default', text: type };
        return <Tag color={config.color}>{config.text}</Tag>;
      }
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status) => {
        const config = API_STATUS_CONFIG[status] || { color: 'default', icon: null, text: status };
        return (
          <Tag color={config.color} icon={config.icon}>
            {config.text}
          </Tag>
        );
      }
    },
    {
      title: '性能指标',
      key: 'metrics',
      width: 150,
      render: (_, record) => {
        const { metrics } = record;
        if (!metrics) return <Text type="secondary">暂无数据</Text>;
        
        return (
          <Space direction="vertical" size={2}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Text style={{ fontSize: '12px', color: '#666' }}>成功率:</Text>
              <Progress
                percent={metrics.successRate}
                size="small"
                style={{ width: 60 }}
                strokeColor={metrics.successRate >= 95 ? '#52c41a' : metrics.successRate >= 90 ? '#faad14' : '#f5222d'}
              />
              <Text style={{ fontSize: '12px' }}>{metrics.successRate}%</Text>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Text style={{ fontSize: '12px', color: '#666' }}>调用:</Text>
              <Text style={{ fontSize: '12px', fontWeight: 500 }}>{metrics.totalCalls}</Text>
              <Text style={{ fontSize: '12px', color: '#666' }}>次</Text>
            </div>
          </Space>
        );
      }
    },
    {
      title: '作者',
      dataIndex: 'author',
      key: 'author',
      width: 100,
      render: (author) => (
        <Space>
          <Avatar size="small" icon={<UserOutlined />} />
          <Text>{author}</Text>
        </Space>
      )
    },
    {
      title: '更新时间',
      dataIndex: 'updatedAt',
      key: 'updatedAt',
      width: 120,
      render: (date) => (
        <Text style={{ fontSize: '12px', color: '#666' }}>
          {new Date(date).toLocaleDateString('zh-CN')}
        </Text>
      )
    },
    {
      title: '操作',
      key: 'actions',
      width: 120,
      render: (_, record) => (
        <Space>
          <Button type="link" size="small">
            编辑
          </Button>
          <Button type="link" size="small">
            测试
          </Button>
          <Button type="link" size="small" danger>
            删除
          </Button>
        </Space>
      )
    }
  ];

  // 统计卡片数据
  const statisticsData = [
    {
      title: 'API总数',
      value: stats?.total || 0,
      icon: <ApiOutlined style={{ color: '#1890ff' }} />,
      color: '#1890ff'
    },
    {
      title: '已发布',
      value: stats?.published || 0,
      icon: <CheckCircleOutlined style={{ color: '#52c41a' }} />,
      color: '#52c41a'
    },
    {
      title: '草稿',
      value: stats?.draft || 0,
      icon: <ClockCircleOutlined style={{ color: '#faad14' }} />,
      color: '#faad14'
    },
    {
      title: '总调用次数',
      value: stats?.totalCalls || 0,
      icon: <ThunderboltOutlined style={{ color: '#722ed1' }} />,
      color: '#722ed1',
      suffix: '次'
    }
  ];

  return (
    <div style={{ padding: '24px', background: '#f5f5f5', minHeight: '100vh' }}>
      {/* 页面标题 */}
      <div style={{ marginBottom: '24px' }}>
        <Title level={2} style={{ margin: 0, color: '#262626' }}>
          <ApiOutlined style={{ marginRight: '8px', color: '#1890ff' }} />
          API管理中心
        </Title>
        <Text type="secondary">
          管理和监控您的API服务 • 当前模式: 
          <Tag color={modeConfig.isMock ? 'orange' : 'green'}>
            {modeConfig.isMock ? 'Mock模式' : 'API模式'}
          </Tag>
        </Text>
      </div>

      {/* 统计卡片 */}
      <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
        {statisticsData.map((item, index) => (
          <Col xs={24} sm={12} md={6} key={index}>
            <Card
              style={{
                borderRadius: '8px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                border: 'none'
              }}
            >
              <Statistic
                title={
                  <Text style={{ color: '#666', fontSize: '14px' }}>
                    {item.title}
                  </Text>
                }
                value={item.value}
                suffix={item.suffix}
                prefix={item.icon}
                valueStyle={{
                  color: item.color,
                  fontSize: '24px',
                  fontWeight: 'bold'
                }}
              />
            </Card>
          </Col>
        ))}
      </Row>

      {/* 操作栏 */}
      <Card
        style={{
          marginBottom: '16px',
          borderRadius: '8px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          border: 'none'
        }}
      >
        <Row justify="space-between" align="middle">
          <Col>
            <Space size="middle">
              <Search
                placeholder="搜索API名称、描述或标签"
                allowClear
                style={{ width: 300 }}
                onSearch={handleSearch}
                enterButton={<SearchOutlined />}
              />
              <Select
                value={statusFilter}
                onChange={setStatusFilter}
                style={{ width: 120 }}
              >
                <Option value="all">全部状态</Option>
                <Option value="published">已发布</Option>
                <Option value="draft">草稿</Option>
                <Option value="approved">已审核</Option>
                <Option value="rejected">已拒绝</Option>
              </Select>
              <Select
                value={typeFilter}
                onChange={setTypeFilter}
                style={{ width: 140 }}
              >
                <Option value="all">全部类型</Option>
                <Option value="lowcode_db">低代码数据库</Option>
                <Option value="lowcode_ds">低代码数据源</Option>
                <Option value="uploaded">上传文件</Option>
              </Select>
            </Space>
          </Col>
          <Col>
            <Space>
              <Button
                icon={<ReloadOutlined />}
                onClick={handleRefresh}
                loading={loading}
              >
                刷新
              </Button>
              <Button
                type="primary"
                icon={<PlusOutlined />}
                style={{
                  borderRadius: '6px',
                  boxShadow: '0 2px 4px rgba(24,144,255,0.3)'
                }}
              >
                创建API
              </Button>
            </Space>
          </Col>
        </Row>
      </Card>

      {/* API列表 */}
      <Card
        style={{
          borderRadius: '8px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          border: 'none'
        }}
      >
        <Table
          columns={columns}
          dataSource={apis?.data || []}
          loading={loading}
          rowKey="id"
          pagination={{
            current: apis?.pagination?.page || 1,
            pageSize: apis?.pagination?.limit || 10,
            total: apis?.pagination?.total || 0,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => `第 ${range[0]}-${range[1]} 条，共 ${total} 条`,
            pageSizeOptions: ['10', '20', '50', '100']
          }}
          locale={{
            emptyText: (
              <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                description="暂无API数据"
              >
                <Button type="primary" icon={<PlusOutlined />}>
                  创建第一个API
                </Button>
              </Empty>
            )
          }}
          scroll={{ x: 1200 }}
        />
      </Card>
    </div>
  );
};

export default ApiDashboard;