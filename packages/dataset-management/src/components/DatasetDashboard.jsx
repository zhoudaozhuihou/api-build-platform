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
  Upload,
  Modal,
  Badge,
  Empty,
  Spin,
  Dropdown,
  Menu
} from 'antd';
import {
  DatabaseOutlined,
  CloudUploadOutlined,
  FileTextOutlined,
  DownloadOutlined,
  EyeOutlined,
  SearchOutlined,
  PlusOutlined,
  ReloadOutlined,
  MoreOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  InboxOutlined,
  BarChartOutlined,
  UserOutlined,
  CalendarOutlined
} from '@ant-design/icons';
import { useDispatch, useSelector } from 'react-redux';
import { fetchDatasets, uploadDataset, updateDataset, deleteDataset } from '../slices/datasetBackendSlice';
import { modeConfig } from '@api-build-example/config-utils/modeConfig';

const { Title, Text } = Typography;
const { Search } = Input;
const { Option } = Select;
const { Dragger } = Upload;

// 数据集状态配置
const DATASET_STATUS_CONFIG = {
  active: {
    color: 'success',
    icon: <CheckCircleOutlined />,
    text: '活跃'
  },
  processing: {
    color: 'processing',
    icon: <ClockCircleOutlined />,
    text: '处理中'
  },
  archived: {
    color: 'default',
    icon: <InboxOutlined />,
    text: '已归档'
  }
};

// 数据集类型配置
const DATASET_TYPE_CONFIG = {
  csv: {
    color: 'green',
    text: 'CSV'
  },
  json: {
    color: 'blue',
    text: 'JSON'
  },
  xlsx: {
    color: 'orange',
    text: 'Excel'
  },
  xml: {
    color: 'purple',
    text: 'XML'
  }
};

// 可见性配置
const VISIBILITY_CONFIG = {
  public: {
    color: 'green',
    text: '公开'
  },
  private: {
    color: 'red',
    text: '私有'
  },
  internal: {
    color: 'orange',
    text: '内部'
  }
};

const DatasetDashboard = () => {
  const dispatch = useDispatch();
  const { datasets, loading, stats } = useSelector(state => state.datasetBackend || {});
  
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [visibilityFilter, setVisibilityFilter] = useState('all');
  const [sortBy, setSortBy] = useState('updatedAt');
  const [sortOrder, setSortOrder] = useState('desc');
  const [uploadModalVisible, setUploadModalVisible] = useState(false);

  useEffect(() => {
    // 加载数据集列表
    dispatch(fetchDatasets({
      search: searchText,
      status: statusFilter === 'all' ? undefined : statusFilter,
      type: typeFilter === 'all' ? undefined : typeFilter,
      visibility: visibilityFilter === 'all' ? undefined : visibilityFilter,
      sortBy,
      sortOrder
    }));
  }, [dispatch, searchText, statusFilter, typeFilter, visibilityFilter, sortBy, sortOrder]);

  // 处理搜索
  const handleSearch = (value) => {
    setSearchText(value);
  };

  // 处理刷新
  const handleRefresh = () => {
    dispatch(fetchDatasets({
      search: searchText,
      status: statusFilter === 'all' ? undefined : statusFilter,
      type: typeFilter === 'all' ? undefined : typeFilter,
      visibility: visibilityFilter === 'all' ? undefined : visibilityFilter,
      sortBy,
      sortOrder
    }));
  };

  // 处理文件上传
  const handleUpload = ({ file }) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('name', file.name.split('.')[0]);
    formData.append('description', `上传的${file.name}文件`);
    formData.append('type', file.name.split('.').pop().toLowerCase());
    formData.append('visibility', 'private');
    
    dispatch(uploadDataset(formData));
    setUploadModalVisible(false);
  };

  // 操作菜单
  const getActionMenu = (record) => (
    <Menu>
      <Menu.Item key="view" icon={<EyeOutlined />}>
        预览数据
      </Menu.Item>
      <Menu.Item key="download" icon={<DownloadOutlined />}>
        下载数据集
      </Menu.Item>
      <Menu.Divider />
      <Menu.Item key="edit">
        编辑信息
      </Menu.Item>
      <Menu.Item key="delete" danger>
        删除数据集
      </Menu.Item>
    </Menu>
  );

  // 表格列配置
  const columns = [
    {
      title: '数据集名称',
      dataIndex: 'name',
      key: 'name',
      width: 200,
      render: (text, record) => (
        <Space>
          <Avatar 
            size="small" 
            icon={<DatabaseOutlined />} 
            style={{ backgroundColor: '#52c41a' }} 
          />
          <div>
            <div style={{ fontWeight: 500 }}>{text}</div>
            <Text type="secondary" style={{ fontSize: '12px' }}>
              {record.formattedSize || '未知大小'}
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
      width: 80,
      render: (type) => {
        const config = DATASET_TYPE_CONFIG[type] || { color: 'default', text: type };
        return <Tag color={config.color}>{config.text}</Tag>;
      }
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status) => {
        const config = DATASET_STATUS_CONFIG[status] || { color: 'default', icon: null, text: status };
        return (
          <Tag color={config.color} icon={config.icon}>
            {config.text}
          </Tag>
        );
      }
    },
    {
      title: '可见性',
      dataIndex: 'visibility',
      key: 'visibility',
      width: 80,
      render: (visibility) => {
        const config = VISIBILITY_CONFIG[visibility] || { color: 'default', text: visibility };
        return <Tag color={config.color}>{config.text}</Tag>;
      }
    },
    {
      title: '记录数',
      dataIndex: 'recordCount',
      key: 'recordCount',
      width: 100,
      render: (count) => (
        <Text style={{ fontWeight: 500 }}>
          {count?.toLocaleString() || 0}
        </Text>
      )
    },
    {
      title: '使用情况',
      key: 'usage',
      width: 120,
      render: (_, record) => (
        <Space direction="vertical" size={2}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <EyeOutlined style={{ color: '#1890ff', fontSize: '12px' }} />
            <Text style={{ fontSize: '12px' }}>{record.viewCount || 0}</Text>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <DownloadOutlined style={{ color: '#52c41a', fontSize: '12px' }} />
            <Text style={{ fontSize: '12px' }}>{record.downloadCount || 0}</Text>
          </div>
        </Space>
      )
    },
    {
      title: '质量评分',
      key: 'quality',
      width: 100,
      render: (_, record) => {
        const score = record.metadata?.quality_score || 0;
        return (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Progress
              type="circle"
              percent={score}
              size={32}
              strokeColor={score >= 90 ? '#52c41a' : score >= 70 ? '#faad14' : '#f5222d'}
            />
            <Text style={{ fontSize: '12px' }}>{score}分</Text>
          </div>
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
        <Space>
          <CalendarOutlined style={{ color: '#666', fontSize: '12px' }} />
          <Text style={{ fontSize: '12px', color: '#666' }}>
            {new Date(date).toLocaleDateString('zh-CN')}
          </Text>
        </Space>
      )
    },
    {
      title: '操作',
      key: 'actions',
      width: 80,
      render: (_, record) => (
        <Dropdown overlay={getActionMenu(record)} trigger={['click']}>
          <Button type="text" icon={<MoreOutlined />} />
        </Dropdown>
      )
    }
  ];

  // 统计卡片数据
  const statisticsData = [
    {
      title: '数据集总数',
      value: stats?.total || 0,
      icon: <DatabaseOutlined style={{ color: '#1890ff' }} />,
      color: '#1890ff'
    },
    {
      title: '活跃数据集',
      value: stats?.active || 0,
      icon: <CheckCircleOutlined style={{ color: '#52c41a' }} />,
      color: '#52c41a'
    },
    {
      title: '总记录数',
      value: stats?.totalRecords || 0,
      icon: <FileTextOutlined style={{ color: '#722ed1' }} />,
      color: '#722ed1',
      formatter: (value) => value.toLocaleString()
    },
    {
      title: '总下载次数',
      value: stats?.totalDownloads || 0,
      icon: <DownloadOutlined style={{ color: '#fa8c16' }} />,
      color: '#fa8c16'
    }
  ];

  return (
    <div style={{ padding: '24px', background: '#f5f5f5', minHeight: '100vh' }}>
      {/* 页面标题 */}
      <div style={{ marginBottom: '24px' }}>
        <Title level={2} style={{ margin: 0, color: '#262626' }}>
          <DatabaseOutlined style={{ marginRight: '8px', color: '#52c41a' }} />
          数据集管理中心
        </Title>
        <Text type="secondary">
          管理和分析您的数据集资源 • 当前模式: 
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
                formatter={item.formatter}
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
                placeholder="搜索数据集名称、描述或标签"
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
                <Option value="active">活跃</Option>
                <Option value="processing">处理中</Option>
                <Option value="archived">已归档</Option>
              </Select>
              <Select
                value={typeFilter}
                onChange={setTypeFilter}
                style={{ width: 100 }}
              >
                <Option value="all">全部类型</Option>
                <Option value="csv">CSV</Option>
                <Option value="json">JSON</Option>
                <Option value="xlsx">Excel</Option>
                <Option value="xml">XML</Option>
              </Select>
              <Select
                value={visibilityFilter}
                onChange={setVisibilityFilter}
                style={{ width: 100 }}
              >
                <Option value="all">全部可见性</Option>
                <Option value="public">公开</Option>
                <Option value="private">私有</Option>
                <Option value="internal">内部</Option>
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
                icon={<CloudUploadOutlined />}
                onClick={() => setUploadModalVisible(true)}
                style={{
                  borderRadius: '6px',
                  boxShadow: '0 2px 4px rgba(82,196,26,0.3)'
                }}
              >
                上传数据集
              </Button>
            </Space>
          </Col>
        </Row>
      </Card>

      {/* 数据集列表 */}
      <Card
        style={{
          borderRadius: '8px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          border: 'none'
        }}
      >
        <Table
          columns={columns}
          dataSource={datasets?.data || []}
          loading={loading}
          rowKey="id"
          pagination={{
            current: datasets?.pagination?.page || 1,
            pageSize: datasets?.pagination?.limit || 10,
            total: datasets?.pagination?.total || 0,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => `第 ${range[0]}-${range[1]} 条，共 ${total} 条`,
            pageSizeOptions: ['10', '20', '50', '100']
          }}
          locale={{
            emptyText: (
              <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                description="暂无数据集"
              >
                <Button 
                  type="primary" 
                  icon={<CloudUploadOutlined />}
                  onClick={() => setUploadModalVisible(true)}
                >
                  上传第一个数据集
                </Button>
              </Empty>
            )
          }}
          scroll={{ x: 1400 }}
        />
      </Card>

      {/* 上传数据集模态框 */}
      <Modal
        title="上传数据集"
        open={uploadModalVisible}
        onCancel={() => setUploadModalVisible(false)}
        footer={null}
        width={600}
      >
        <Dragger
          name="file"
          multiple={false}
          customRequest={handleUpload}
          accept=".csv,.json,.xlsx,.xml"
          style={{ padding: '20px' }}
        >
          <p className="ant-upload-drag-icon">
            <InboxOutlined style={{ fontSize: '48px', color: '#1890ff' }} />
          </p>
          <p className="ant-upload-text">点击或拖拽文件到此区域上传</p>
          <p className="ant-upload-hint">
            支持 CSV、JSON、Excel、XML 格式文件
          </p>
        </Dragger>
      </Modal>
    </div>
  );
};

export default DatasetDashboard;