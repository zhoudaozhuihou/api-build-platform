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
  Menu,
  Form,
  message,
  Divider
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
  CalendarOutlined,
  EditOutlined,
  DeleteOutlined,
  ShareAltOutlined,
  StarOutlined,
  TrophyOutlined,
  ThunderboltOutlined,
  FileExcelOutlined,
  FileOutlined,
  CodeOutlined,
  GlobalOutlined,
  LockOutlined,
  TeamOutlined
} from '@ant-design/icons';
import { useDispatch, useSelector } from 'react-redux';
import { fetchDatasets, uploadDataset, updateDataset, deleteDataset } from '../slices/datasetBackendSlice';
import { modeConfig } from '@api-build-example/config-utils/modeConfig';

const { Title, Text, Paragraph } = Typography;
const { Search } = Input;
const { Option } = Select;
const { Dragger } = Upload;

// 数据集状态配置
const DATASET_STATUS_CONFIG = {
  active: {
    color: 'success',
    icon: <CheckCircleOutlined />,
    text: '活跃',
    bgColor: '#f6ffed',
    borderColor: '#b7eb8f'
  },
  processing: {
    color: 'processing',
    icon: <ClockCircleOutlined />,
    text: '处理中',
    bgColor: '#e6f7ff',
    borderColor: '#91d5ff'
  },
  archived: {
    color: 'default',
    icon: <InboxOutlined />,
    text: '已归档',
    bgColor: '#fafafa',
    borderColor: '#d9d9d9'
  }
};

// 数据集类型配置
const DATASET_TYPE_CONFIG = {
  csv: {
    color: 'green',
    text: 'CSV',
    icon: '📊',
    bgColor: '#f6ffed'
  },
  json: {
    color: 'blue',
    text: 'JSON',
    icon: '🔧',
    bgColor: '#e6f7ff'
  },
  xlsx: {
    color: 'orange',
    text: 'Excel',
    icon: '📈',
    bgColor: '#fff7e6'
  },
  xml: {
    color: 'purple',
    text: 'XML',
    icon: '📄',
    bgColor: '#f9f0ff'
  }
};

// 可见性配置
const VISIBILITY_CONFIG = {
  public: {
    color: 'green',
    text: '公开',
    icon: <GlobalOutlined />
  },
  private: {
    color: 'red',
    text: '私有',
    icon: <LockOutlined />
  },
  internal: {
    color: 'blue',
    text: '内部',
    icon: <TeamOutlined />
  }
};

const EnhancedDatasetDashboard = () => {
  const dispatch = useDispatch();
  const { datasets = [], loading = false, stats = {} } = useSelector(state => state.datasetBackend || {});
  
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [visibilityFilter, setVisibilityFilter] = useState('all');
  const [sortBy, setSortBy] = useState('updatedAt');
  const [sortOrder, setSortOrder] = useState('desc');
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const [isUploadModalVisible, setIsUploadModalVisible] = useState(false);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [editingDataset, setEditingDataset] = useState(null);
  const [form] = Form.useForm();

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

  const handleSearch = (value) => {
    setSearchText(value);
  };

  const handleRefresh = () => {
    dispatch(fetchDatasets({
      search: searchText,
      status: statusFilter === 'all' ? undefined : statusFilter,
      type: typeFilter === 'all' ? undefined : typeFilter,
      visibility: visibilityFilter === 'all' ? undefined : visibilityFilter,
      sortBy,
      sortOrder
    }));
    message.success('数据已刷新');
  };

  const handleUpload = () => {
    setIsUploadModalVisible(true);
  };

  const handleEditDataset = (dataset) => {
    setEditingDataset(dataset);
    form.setFieldsValue(dataset);
    setIsEditModalVisible(true);
  };

  const handleDeleteDataset = (datasetId) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除这个数据集吗？此操作不可恢复。',
      okText: '删除',
      okType: 'danger',
      cancelText: '取消',
      onOk: () => {
        dispatch(deleteDataset(datasetId));
        message.success('数据集已删除');
      }
    });
  };

  const handleDownload = (dataset) => {
    message.info(`正在下载 ${dataset.name}...`);
    // 这里可以添加实际的下载逻辑
  };

  const handleShare = (dataset) => {
    Modal.info({
      title: '分享数据集',
      content: (
        <div>
          <p>数据集链接：</p>
          <Input.TextArea 
            value={`${window.location.origin}/datasets/${dataset.id}`}
            readOnly
            rows={2}
          />
        </div>
      ),
      okText: '复制链接'
    });
  };

  const getActionMenu = (record) => (
    <Menu>
      <Menu.Item key="view" icon={<EyeOutlined />}>
        查看详情
      </Menu.Item>
      <Menu.Item key="edit" icon={<EditOutlined />} onClick={() => handleEditDataset(record)}>
        编辑
      </Menu.Item>
      <Menu.Item key="download" icon={<DownloadOutlined />} onClick={() => handleDownload(record)}>
        下载
      </Menu.Item>
      <Menu.Item key="share" icon={<ShareAltOutlined />} onClick={() => handleShare(record)}>
        分享
      </Menu.Item>
      <Menu.Divider />
      <Menu.Item key="delete" icon={<DeleteOutlined />} danger onClick={() => handleDeleteDataset(record.id)}>
        删除
      </Menu.Item>
    </Menu>
  );

  const uploadProps = {
    name: 'file',
    multiple: true,
    action: '/api/datasets/upload',
    onChange(info) {
      const { status } = info.file;
      if (status !== 'uploading') {
        console.log(info.file, info.fileList);
      }
      if (status === 'done') {
        message.success(`${info.file.name} 文件上传成功`);
        dispatch(fetchDatasets());
      } else if (status === 'error') {
        message.error(`${info.file.name} 文件上传失败`);
      }
    },
    onDrop(e) {
      console.log('Dropped files', e.dataTransfer.files);
    },
  };

  // 表格列配置
  const columns = [
    {
      title: '数据集信息',
      dataIndex: 'name',
      key: 'name',
      width: 300,
      render: (name, record) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              background: `linear-gradient(135deg, ${DATASET_TYPE_CONFIG[record.type]?.color || '#1890ff'}20, ${DATASET_TYPE_CONFIG[record.type]?.color || '#1890ff'}40)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px',
              border: `2px solid ${DATASET_TYPE_CONFIG[record.type]?.color || '#1890ff'}30`
            }}
          >
            {DATASET_TYPE_CONFIG[record.type]?.icon || '📊'}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <Text strong style={{ fontSize: '16px', color: '#262626' }}>{name}</Text>
              {record.isStarred && <StarOutlined style={{ color: '#faad14' }} />}
              {record.isHot && <TrophyOutlined style={{ color: '#ff4d4f' }} />}
            </div>
            <Text type="secondary" style={{ fontSize: '12px', display: 'block', marginBottom: '4px' }}>
              {record.description || '暂无描述'}
            </Text>
            <div style={{ display: 'flex', gap: '4px' }}>
              <Tag 
                color={DATASET_TYPE_CONFIG[record.type]?.color} 
                style={{ 
                  fontSize: '11px', 
                  padding: '2px 6px',
                  borderRadius: '4px',
                  border: 'none'
                }}
              >
                {DATASET_TYPE_CONFIG[record.type]?.text}
              </Tag>
              <Tag 
                color={VISIBILITY_CONFIG[record.visibility]?.color}
                icon={VISIBILITY_CONFIG[record.visibility]?.icon}
                style={{ fontSize: '11px', padding: '2px 6px', borderRadius: '4px' }}
              >
                {VISIBILITY_CONFIG[record.visibility]?.text}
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
        const config = DATASET_STATUS_CONFIG[status] || DATASET_STATUS_CONFIG.active;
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
      title: '数据统计',
      key: 'statistics',
      width: 180,
      render: (_, record) => {
        const recordCount = record.recordCount || Math.floor(Math.random() * 100000);
        const size = record.size || `${(Math.random() * 100).toFixed(1)}MB`;
        const qualityScore = record.metadata?.quality_score || Math.floor(Math.random() * 40 + 60);
        
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <BarChartOutlined style={{ color: '#1890ff', fontSize: '14px' }} />
              <Text style={{ fontSize: '12px' }}>记录: {recordCount.toLocaleString()}</Text>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <DatabaseOutlined style={{ color: '#52c41a', fontSize: '14px' }} />
              <Text style={{ fontSize: '12px' }}>大小: {size}</Text>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <TrophyOutlined style={{ color: '#722ed1', fontSize: '14px' }} />
              <Text style={{ fontSize: '12px' }}>质量: {qualityScore}分</Text>
              <Progress 
                percent={qualityScore} 
                size="small" 
                style={{ width: '40px' }}
                strokeColor={qualityScore >= 80 ? '#52c41a' : qualityScore >= 60 ? '#faad14' : '#ff4d4f'}
                showInfo={false}
              />
            </div>
          </div>
        );
      }
    },
    {
      title: '使用情况',
      key: 'usage',
      width: 140,
      render: (_, record) => {
        const viewCount = record.viewCount || Math.floor(Math.random() * 1000);
        const downloadCount = record.downloadCount || Math.floor(Math.random() * 100);
        
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <EyeOutlined style={{ color: '#1890ff', fontSize: '14px' }} />
              <Text style={{ fontSize: '12px' }}>查看: {viewCount}</Text>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <DownloadOutlined style={{ color: '#52c41a', fontSize: '14px' }} />
              <Text style={{ fontSize: '12px' }}>下载: {downloadCount}</Text>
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
            <Text type="secondary" style={{ fontSize: '11px' }}>数据分析师</Text>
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
      width: 80,
      render: (_, record) => (
        <Dropdown overlay={getActionMenu(record)} trigger={['click']} placement="bottomRight">
          <Button 
            type="text" 
            icon={<MoreOutlined />}
            style={{
              borderRadius: '6px',
              padding: '4px 8px'
            }}
          />
        </Dropdown>
      )
    }
  ];

  // 统计卡片数据
  const statisticsData = [
    {
      title: '数据集总数',
      value: stats?.total || 0,
      icon: <DatabaseOutlined />,
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      change: '+15%',
      changeType: 'increase'
    },
    {
      title: '活跃数据集',
      value: stats?.active || 0,
      icon: <CheckCircleOutlined />,
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      change: '+5%',
      changeType: 'increase'
    },
    {
      title: '总记录数',
      value: stats?.totalRecords || 0,
      icon: <BarChartOutlined />,
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      suffix: '条',
      change: '+32%',
      changeType: 'increase'
    },
    {
      title: '存储空间',
      value: stats?.totalSize || '0GB',
      icon: <CloudUploadOutlined />,
      gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      change: '+8%',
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
              <DatabaseOutlined style={{ marginRight: '12px', color: '#667eea' }} />
              数据集管理中心
            </Title>
            <Paragraph style={{ margin: '8px 0 0 0', fontSize: '16px', color: '#666' }}>
              管理和分析您的数据集 • 当前模式: 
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
                {modeConfig.isMock ? '🧪 Mock模式' : '🚀 数据模式'}
              </Tag>
            </Paragraph>
          </div>
          <Button
            type="primary"
            size="large"
            icon={<CloudUploadOutlined />}
            onClick={handleUpload}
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
            上传数据集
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
                placeholder="🔍 搜索数据集名称、描述或标签"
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
                <Option value="active">✅ 活跃</Option>
                <Option value="processing">⏳ 处理中</Option>
                <Option value="archived">📦 已归档</Option>
              </Select>
              <Select
                value={typeFilter}
                onChange={setTypeFilter}
                style={{ width: 140 }}
                size="large"
              >
                <Option value="all">📊 全部类型</Option>
                <Option value="csv">📊 CSV</Option>
                <Option value="json">🔧 JSON</Option>
                <Option value="xlsx">📈 Excel</Option>
                <Option value="xml">📄 XML</Option>
              </Select>
              <Select
                value={visibilityFilter}
                onChange={setVisibilityFilter}
                style={{ width: 120 }}
                size="large"
              >
                <Option value="all">👁️ 全部</Option>
                <Option value="public">🌍 公开</Option>
                <Option value="private">🔒 私有</Option>
                <Option value="internal">👥 内部</Option>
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
            </Space>
          </Col>
        </Row>
      </Card>

      {/* 数据集列表 */}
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
          dataSource={datasets}
          rowKey="id"
          loading={loading}
          rowSelection={rowSelection}
          pagination={{
            total: datasets.length,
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
                description="暂无数据集"
                style={{ padding: '48px 0' }}
              >
                <Button 
                  type="primary" 
                  icon={<CloudUploadOutlined />}
                  onClick={handleUpload}
                  style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    border: 'none',
                    borderRadius: '8px'
                  }}
                >
                  上传第一个数据集
                </Button>
              </Empty>
            )
          }}
        />
      </Card>

      {/* 上传数据集模态框 */}
      <Modal
        title={
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <CloudUploadOutlined style={{ color: '#667eea' }} />
            上传数据集
          </div>
        }
        open={isUploadModalVisible}
        onCancel={() => setIsUploadModalVisible(false)}
        footer={null}
        width={600}
        style={{ top: 20 }}
      >
        <div style={{ marginTop: '20px' }}>
          <Dragger {...uploadProps} style={{ borderRadius: '12px' }}>
            <p className="ant-upload-drag-icon">
              <InboxOutlined style={{ fontSize: '48px', color: '#667eea' }} />
            </p>
            <p className="ant-upload-text" style={{ fontSize: '16px', fontWeight: '500' }}>
              点击或拖拽文件到此区域上传
            </p>
            <p className="ant-upload-hint" style={{ color: '#666' }}>
              支持 CSV、JSON、Excel、XML 等格式。支持批量上传。
            </p>
          </Dragger>
        </div>
      </Modal>

      {/* 编辑数据集模态框 */}
      <Modal
        title={
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <EditOutlined style={{ color: '#667eea' }} />
            编辑数据集
          </div>
        }
        open={isEditModalVisible}
        onOk={() => {
          form.validateFields().then(values => {
            dispatch(updateDataset({ ...editingDataset, ...values }));
            message.success('数据集已更新');
            setIsEditModalVisible(false);
            form.resetFields();
          });
        }}
        onCancel={() => {
          setIsEditModalVisible(false);
          form.resetFields();
        }}
        width={600}
        okText="更新"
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
            label="数据集名称"
            rules={[{ required: true, message: '请输入数据集名称' }]}
          >
            <Input placeholder="请输入数据集名称" size="large" />
          </Form.Item>
          <Form.Item
            name="description"
            label="数据集描述"
            rules={[{ required: true, message: '请输入数据集描述' }]}
          >
            <Input.TextArea placeholder="请输入数据集描述" rows={3} />
          </Form.Item>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="visibility"
                label="可见性"
                rules={[{ required: true, message: '请选择可见性' }]}
              >
                <Select placeholder="请选择可见性" size="large">
                  <Option value="public">🌍 公开</Option>
                  <Option value="private">🔒 私有</Option>
                  <Option value="internal">👥 内部</Option>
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
                  <Option value="active">✅ 活跃</Option>
                  <Option value="processing">⏳ 处理中</Option>
                  <Option value="archived">📦 已归档</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>
    </div>
  );
};

export default EnhancedDatasetDashboard;