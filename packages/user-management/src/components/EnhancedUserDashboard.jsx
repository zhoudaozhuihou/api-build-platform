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
  Avatar,
  Typography,
  Modal,
  Form,
  Badge,
  Empty,
  Spin,
  Dropdown,
  Menu,
  Switch,
  DatePicker,
  message,
  Progress,
  Divider
} from 'antd';
import {
  UserOutlined,
  TeamOutlined,
  CrownOutlined,
  SafetyCertificateOutlined,
  SearchOutlined,
  PlusOutlined,
  ReloadOutlined,
  MoreOutlined,
  EditOutlined,
  DeleteOutlined,
  LockOutlined,
  UnlockOutlined,
  MailOutlined,
  ClockCircleOutlined,
  PhoneOutlined,
  CalendarOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  ExclamationCircleOutlined,
  StarOutlined,
  TrophyOutlined,
  RiseOutlined,
  UserAddOutlined
} from '@ant-design/icons';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsers, createUser, updateUser, deleteUser } from '../slices/userBackendSlice';
import { modeConfig } from '@api-build-example/config-utils/modeConfig';

const { Title, Text } = Typography;
const { Search } = Input;
const { Option } = Select;
const { RangePicker } = DatePicker;

// 增强的样式配置
const enhancedStyles = {
  pageContainer: {
    padding: '24px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    minHeight: '100vh',
    position: 'relative'
  },
  contentWrapper: {
    background: 'rgba(255, 255, 255, 0.95)',
    borderRadius: '16px',
    padding: '32px',
    backdropFilter: 'blur(10px)',
    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)'
  },
  headerCard: {
    background: 'linear-gradient(135deg, #1890ff 0%, #096dd9 100%)',
    border: 'none',
    borderRadius: '16px',
    marginBottom: '24px',
    overflow: 'hidden'
  },
  statisticCard: {
    borderRadius: '12px',
    border: 'none',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12)',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    overflow: 'hidden',
    position: 'relative'
  },
  actionCard: {
    borderRadius: '12px',
    border: 'none',
    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.08)',
    marginBottom: '16px'
  },
  tableCard: {
    borderRadius: '12px',
    border: 'none',
    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.08)'
  },
  primaryButton: {
    borderRadius: '8px',
    height: '40px',
    background: 'linear-gradient(135deg, #1890ff 0%, #096dd9 100%)',
    border: 'none',
    boxShadow: '0 4px 12px rgba(24, 144, 255, 0.4)',
    transition: 'all 0.3s ease'
  },
  avatarContainer: {
    position: 'relative',
    display: 'inline-block'
  },
  statusDot: {
    position: 'absolute',
    bottom: '2px',
    right: '2px',
    width: '12px',
    height: '12px',
    borderRadius: '50%',
    border: '2px solid white'
  }
};

// 用户状态配置
const USER_STATUS_CONFIG = {
  active: {
    color: 'success',
    icon: <CheckCircleOutlined />,
    text: '活跃',
    dotColor: '#52c41a'
  },
  inactive: {
    color: 'default',
    icon: <CloseCircleOutlined />,
    text: '非活跃',
    dotColor: '#d9d9d9'
  },
  suspended: {
    color: 'error',
    icon: <ExclamationCircleOutlined />,
    text: '已暂停',
    dotColor: '#ff4d4f'
  },
  pending: {
    color: 'processing',
    icon: <ClockCircleOutlined />,
    text: '待审核',
    dotColor: '#1890ff'
  }
};

// 角色配置
const ROLE_CONFIG = {
  admin: {
    color: 'red',
    icon: <CrownOutlined />,
    text: '管理员',
    gradient: 'linear-gradient(135deg, #ff4d4f 0%, #cf1322 100%)'
  },
  manager: {
    color: 'orange',
    icon: <SafetyCertificateOutlined />,
    text: '管理者',
    gradient: 'linear-gradient(135deg, #fa8c16 0%, #d46b08 100%)'
  },
  user: {
    color: 'blue',
    icon: <UserOutlined />,
    text: '普通用户',
    gradient: 'linear-gradient(135deg, #1890ff 0%, #096dd9 100%)'
  },
  viewer: {
    color: 'green',
    icon: <TeamOutlined />,
    text: '访客',
    gradient: 'linear-gradient(135deg, #52c41a 0%, #389e0d 100%)'
  }
};

const EnhancedUserDashboard = () => {
  const dispatch = useDispatch();
  const { users, loading, stats } = useSelector(state => state.userBackend || {});
  
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [roleFilter, setRoleFilter] = useState('all');
  const [dateRange, setDateRange] = useState([]);
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc');
  const [createModalVisible, setCreateModalVisible] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [form] = Form.useForm();

  useEffect(() => {
    // 加载用户列表
    dispatch(fetchUsers({
      search: searchText,
      status: statusFilter === 'all' ? undefined : statusFilter,
      role: roleFilter === 'all' ? undefined : roleFilter,
      startDate: dateRange[0]?.format('YYYY-MM-DD'),
      endDate: dateRange[1]?.format('YYYY-MM-DD'),
      sortBy,
      sortOrder
    }));
  }, [dispatch, searchText, statusFilter, roleFilter, dateRange, sortBy, sortOrder]);

  // 处理搜索
  const handleSearch = (value) => {
    setSearchText(value);
  };

  // 处理刷新
  const handleRefresh = () => {
    dispatch(fetchUsers({
      search: searchText,
      status: statusFilter === 'all' ? undefined : statusFilter,
      role: roleFilter === 'all' ? undefined : roleFilter,
      startDate: dateRange[0]?.format('YYYY-MM-DD'),
      endDate: dateRange[1]?.format('YYYY-MM-DD'),
      sortBy,
      sortOrder
    }));
  };

  // 处理创建用户
  const handleCreateUser = async (values) => {
    try {
      await dispatch(createUser(values)).unwrap();
      message.success('用户创建成功');
      setCreateModalVisible(false);
      form.resetFields();
      handleRefresh();
    } catch (error) {
      message.error('用户创建失败: ' + error.message);
    }
  };

  // 处理编辑用户
  const handleEditUser = async (values) => {
    try {
      await dispatch(updateUser({ id: selectedUser.id, ...values })).unwrap();
      message.success('用户更新成功');
      setEditModalVisible(false);
      setSelectedUser(null);
      form.resetFields();
      handleRefresh();
    } catch (error) {
      message.error('用户更新失败: ' + error.message);
    }
  };

  // 处理删除用户
  const handleDeleteUser = (user) => {
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除用户 "${user.username}" 吗？此操作不可恢复。`,
      okText: '确认',
      cancelText: '取消',
      okType: 'danger',
      onOk: async () => {
        try {
          await dispatch(deleteUser(user.id)).unwrap();
          message.success('用户删除成功');
          handleRefresh();
        } catch (error) {
          message.error('用户删除失败: ' + error.message);
        }
      }
    });
  };

  // 处理用户状态切换
  const handleToggleStatus = async (user) => {
    try {
      await dispatch(toggleUserStatus(user.id)).unwrap();
      message.success(`用户状态已${user.status === 'active' ? '禁用' : '启用'}`);
      handleRefresh();
    } catch (error) {
      message.error('状态切换失败: ' + error.message);
    }
  };

  // 打开编辑模态框
  const openEditModal = (user) => {
    setSelectedUser(user);
    form.setFieldsValue({
      username: user.username,
      email: user.email,
      phone: user.phone,
      role: user.role,
      status: user.status
    });
    setEditModalVisible(true);
  };

  // 操作菜单
  const getActionMenu = (record) => (
    <Menu>
      <Menu.Item 
        key="edit" 
        icon={<EditOutlined />}
        onClick={() => openEditModal(record)}
      >
        编辑用户
      </Menu.Item>
      <Menu.Item 
        key="toggle" 
        icon={record.status === 'active' ? <LockOutlined /> : <UnlockOutlined />}
        onClick={() => handleToggleStatus(record)}
      >
        {record.status === 'active' ? '禁用用户' : '启用用户'}
      </Menu.Item>
      <Menu.Divider />
      <Menu.Item 
        key="delete" 
        icon={<DeleteOutlined />}
        danger
        onClick={() => handleDeleteUser(record)}
      >
        删除用户
      </Menu.Item>
    </Menu>
  );

  // 增强的用户头像组件
  const EnhancedAvatar = ({ user }) => {
    const statusConfig = USER_STATUS_CONFIG[user.status] || USER_STATUS_CONFIG.inactive;
    return (
      <div style={enhancedStyles.avatarContainer}>
        <Avatar 
          size="large" 
          src={user.avatar}
          icon={<UserOutlined />}
          style={{ 
            backgroundColor: statusConfig.dotColor,
            border: '3px solid white',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'
          }}
        />
        <div 
          style={{
            ...enhancedStyles.statusDot,
            backgroundColor: statusConfig.dotColor
          }}
        />
      </div>
    );
  };

  // 表格列配置
  const columns = [
    {
      title: '用户信息',
      key: 'userInfo',
      width: 220,
      render: (_, record) => (
        <Space>
          <EnhancedAvatar user={record} />
          <div>
            <div style={{ fontWeight: 600, fontSize: '15px', color: '#262626' }}>
              {record.username}
            </div>
            <Text type="secondary" style={{ fontSize: '12px' }}>
              ID: {record.id}
            </Text>
          </div>
        </Space>
      )
    },
    {
      title: '联系方式',
      key: 'contact',
      width: 220,
      render: (_, record) => (
        <Space direction="vertical" size={4}>
          <Space size={6}>
            <MailOutlined style={{ color: '#1890ff', fontSize: '14px' }} />
            <Text style={{ fontSize: '13px' }}>{record.email}</Text>
          </Space>
          {record.phone && (
            <Space size={6}>
              <PhoneOutlined style={{ color: '#52c41a', fontSize: '14px' }} />
              <Text style={{ fontSize: '13px' }}>{record.phone}</Text>
            </Space>
          )}
        </Space>
      )
    },
    {
      title: '角色',
      dataIndex: 'role',
      key: 'role',
      width: 120,
      render: (role) => {
        const config = ROLE_CONFIG[role] || { color: 'default', icon: null, text: role };
        return (
          <Tag 
            color={config.color} 
            icon={config.icon}
            style={{
              background: config.gradient,
              border: 'none',
              color: 'white',
              fontWeight: 500,
              borderRadius: '6px',
              padding: '4px 8px'
            }}
          >
            {config.text}
          </Tag>
        );
      }
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status) => {
        const config = USER_STATUS_CONFIG[status] || { color: 'default', icon: null, text: status };
        return (
          <Tag 
            color={config.color} 
            icon={config.icon}
            style={{
              borderRadius: '6px',
              fontWeight: 500
            }}
          >
            {config.text}
          </Tag>
        );
      }
    },
    {
      title: '权限',
      key: 'permissions',
      width: 180,
      render: (_, record) => (
        <Space wrap>
          {record.permissions?.slice(0, 2).map(permission => (
            <Tag 
              key={permission} 
              size="small" 
              color="blue"
              style={{
                borderRadius: '4px',
                fontSize: '11px'
              }}
            >
              {permission}
            </Tag>
          ))}
          {record.permissions?.length > 2 && (
            <Tooltip title={record.permissions.slice(2).join(', ')}>
              <Tag 
                size="small" 
                color="default"
                style={{
                  borderRadius: '4px',
                  fontSize: '11px'
                }}
              >
                +{record.permissions.length - 2}
              </Tag>
            </Tooltip>
          )}
        </Space>
      )
    },
    {
      title: '最后登录',
      dataIndex: 'lastLoginAt',
      key: 'lastLoginAt',
      width: 140,
      render: (date) => {
        if (!date) return <Text type="secondary">从未登录</Text>;
        const loginDate = new Date(date);
        const now = new Date();
        const diffHours = Math.floor((now - loginDate) / (1000 * 60 * 60));
        
        let timeText = '';
        let color = '#52c41a';
        
        if (diffHours < 1) {
          timeText = '刚刚';
          color = '#52c41a';
        } else if (diffHours < 24) {
          timeText = `${diffHours}小时前`;
          color = '#1890ff';
        } else if (diffHours < 168) {
          timeText = `${Math.floor(diffHours / 24)}天前`;
          color = '#fa8c16';
        } else {
          timeText = loginDate.toLocaleDateString();
          color = '#8c8c8c';
        }
        
        return (
          <Space size={4}>
            <ClockCircleOutlined style={{ color, fontSize: '12px' }} />
            <Text style={{ fontSize: '12px', color }}>{timeText}</Text>
          </Space>
        );
      }
    },
    {
      title: '操作',
      key: 'actions',
      width: 80,
      render: (_, record) => (
        <Dropdown overlay={getActionMenu(record)} trigger={['click']}>
          <Button 
            type="text" 
            icon={<MoreOutlined />} 
            style={{
              borderRadius: '6px',
              transition: 'all 0.3s ease'
            }}
          />
        </Dropdown>
      )
    }
  ];

  // 统计数据配置
  const statisticsData = [
    {
      title: '总用户数',
      value: stats?.total || 0,
      icon: <UserOutlined />,
      color: '#1890ff',
      gradient: 'linear-gradient(135deg, #1890ff 0%, #096dd9 100%)',
      progress: 85
    },
    {
      title: '活跃用户',
      value: stats?.active || 0,
      icon: <CheckCircleOutlined />,
      color: '#52c41a',
      gradient: 'linear-gradient(135deg, #52c41a 0%, #389e0d 100%)',
      progress: 92
    },
    {
      title: '管理员',
      value: stats?.admins || 0,
      icon: <CrownOutlined />,
      color: '#f5222d',
      gradient: 'linear-gradient(135deg, #f5222d 0%, #cf1322 100%)',
      progress: 78
    },
    {
      title: '今日新增',
      value: stats?.todayNew || 0,
      icon: <UserAddOutlined />,
      color: '#fa8c16',
      gradient: 'linear-gradient(135deg, #fa8c16 0%, #d46b08 100%)',
      progress: 65
    }
  ];

  return (
    <div style={enhancedStyles.pageContainer}>
      <div style={enhancedStyles.contentWrapper}>
        {/* 页面标题 */}
        <Card style={enhancedStyles.headerCard}>
          <div style={{ padding: '16px 0' }}>
            <Title level={2} style={{ margin: 0, color: 'white' }}>
              <TeamOutlined style={{ marginRight: '12px' }} />
              用户管理中心
            </Title>
            <Text style={{ color: 'rgba(255, 255, 255, 0.85)', fontSize: '16px' }}>
              管理系统用户和权限设置 • 当前模式: 
              <Tag 
                color={modeConfig.isMock ? 'orange' : 'green'}
                style={{ 
                  marginLeft: '8px',
                  borderRadius: '4px',
                  fontWeight: 500
                }}
              >
                {modeConfig.isMock ? 'Mock模式' : 'API模式'}
              </Tag>
            </Text>
          </div>
        </Card>

        {/* 统计卡片 */}
        <Row gutter={[24, 24]} style={{ marginBottom: '24px' }}>
          {statisticsData.map((item, index) => (
            <Col xs={24} sm={12} md={6} key={index}>
              <Card
                style={{
                  ...enhancedStyles.statisticCard,
                  background: item.gradient
                }}
                hoverable
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 12px 32px rgba(0, 0, 0, 0.18)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.12)';
                }}
              >
                <div style={{ position: 'relative', zIndex: 2 }}>
                  <Statistic
                    title={
                      <Text style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '14px', fontWeight: 500 }}>
                        {item.title}
                      </Text>
                    }
                    value={item.value}
                    prefix={
                      <span style={{ color: 'white', fontSize: '20px' }}>
                        {item.icon}
                      </span>
                    }
                    valueStyle={{
                      color: 'white',
                      fontSize: '28px',
                      fontWeight: 'bold'
                    }}
                  />
                  <Progress 
                    percent={item.progress} 
                    showInfo={false} 
                    strokeColor="rgba(255, 255, 255, 0.3)"
                    trailColor="rgba(255, 255, 255, 0.1)"
                    style={{ marginTop: '8px' }}
                  />
                </div>
                <div 
                  style={{
                    position: 'absolute',
                    top: '16px',
                    right: '16px',
                    fontSize: '48px',
                    color: 'rgba(255, 255, 255, 0.1)',
                    zIndex: 1
                  }}
                >
                  {item.icon}
                </div>
              </Card>
            </Col>
          ))}
        </Row>

        {/* 操作栏 */}
        <Card style={enhancedStyles.actionCard}>
          <Row justify="space-between" align="middle">
            <Col>
              <Space size="middle">
                <Search
                  placeholder="搜索用户名、邮箱或手机号"
                  allowClear
                  style={{ 
                    width: 320,
                    borderRadius: '8px'
                  }}
                  onSearch={handleSearch}
                  enterButton={
                    <Button 
                      icon={<SearchOutlined />}
                      style={{
                        background: 'linear-gradient(135deg, #1890ff 0%, #096dd9 100%)',
                        border: 'none',
                        borderRadius: '0 8px 8px 0'
                      }}
                    />
                  }
                />
                <Select
                  value={statusFilter}
                  onChange={setStatusFilter}
                  style={{ width: 130, borderRadius: '8px' }}
                >
                  <Option value="all">全部状态</Option>
                  <Option value="active">活跃</Option>
                  <Option value="inactive">非活跃</Option>
                  <Option value="suspended">已暂停</Option>
                  <Option value="pending">待审核</Option>
                </Select>
                <Select
                  value={roleFilter}
                  onChange={setRoleFilter}
                  style={{ width: 130, borderRadius: '8px' }}
                >
                  <Option value="all">全部角色</Option>
                  <Option value="admin">管理员</Option>
                  <Option value="manager">管理者</Option>
                  <Option value="user">普通用户</Option>
                  <Option value="viewer">访客</Option>
                </Select>
                <RangePicker
                  placeholder={['开始日期', '结束日期']}
                  onChange={setDateRange}
                  style={{ width: 260, borderRadius: '8px' }}
                />
              </Space>
            </Col>
            <Col>
              <Space>
                <Button
                  icon={<ReloadOutlined />}
                  onClick={handleRefresh}
                  loading={loading}
                  style={{
                    borderRadius: '8px',
                    height: '40px'
                  }}
                >
                  刷新
                </Button>
                <Button
                  type="primary"
                  icon={<PlusOutlined />}
                  onClick={() => setCreateModalVisible(true)}
                  style={enhancedStyles.primaryButton}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 6px 16px rgba(24, 144, 255, 0.5)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(24, 144, 255, 0.4)';
                  }}
                >
                  新建用户
                </Button>
              </Space>
            </Col>
          </Row>
        </Card>

        {/* 用户列表 */}
        <Card style={enhancedStyles.tableCard}>
          <Table
            columns={columns}
            dataSource={users || []}
            loading={loading}
            rowKey="id"
            pagination={{
              total: users?.length || 0,
              pageSize: 10,
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total, range) => 
                `第 ${range[0]}-${range[1]} 条，共 ${total} 条记录`,
              style: { marginTop: '16px' }
            }}
            scroll={{ x: 1200 }}
            rowClassName={(record, index) => 
              index % 2 === 0 ? 'table-row-light' : 'table-row-dark'
            }
            style={{
              borderRadius: '8px',
              overflow: 'hidden'
            }}
          />
        </Card>

        {/* 创建用户模态框 */}
        <Modal
          title={
            <Space>
              <UserAddOutlined style={{ color: '#1890ff' }} />
              创建新用户
            </Space>
          }
          open={createModalVisible}
          onCancel={() => {
            setCreateModalVisible(false);
            form.resetFields();
          }}
          footer={null}
          width={600}
          style={{ borderRadius: '12px' }}
        >
          <Form
            form={form}
            layout="vertical"
            onFinish={handleCreateUser}
            style={{ marginTop: '24px' }}
          >
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                  name="username"
                  label="用户名"
                  rules={[{ required: true, message: '请输入用户名' }]}
                >
                  <Input 
                    placeholder="请输入用户名" 
                    style={{ borderRadius: '6px' }}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  name="email"
                  label="邮箱"
                  rules={[
                    { required: true, message: '请输入邮箱' },
                    { type: 'email', message: '请输入有效的邮箱地址' }
                  ]}
                >
                  <Input 
                    placeholder="请输入邮箱" 
                    style={{ borderRadius: '6px' }}
                  />
                </Form.Item>
              </Col>
            </Row>
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                  name="phone"
                  label="手机号"
                >
                  <Input 
                    placeholder="请输入手机号" 
                    style={{ borderRadius: '6px' }}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  name="role"
                  label="角色"
                  rules={[{ required: true, message: '请选择角色' }]}
                >
                  <Select 
                    placeholder="请选择角色"
                    style={{ borderRadius: '6px' }}
                  >
                    <Option value="admin">管理员</Option>
                    <Option value="manager">管理者</Option>
                    <Option value="user">普通用户</Option>
                    <Option value="viewer">访客</Option>
                  </Select>
                </Form.Item>
              </Col>
            </Row>
            <Form.Item
              name="status"
              label="状态"
              rules={[{ required: true, message: '请选择状态' }]}
            >
              <Select 
                placeholder="请选择状态"
                style={{ borderRadius: '6px' }}
              >
                <Option value="active">活跃</Option>
                <Option value="inactive">非活跃</Option>
                <Option value="pending">待审核</Option>
              </Select>
            </Form.Item>
            <Form.Item style={{ marginBottom: 0, marginTop: '24px' }}>
              <Space style={{ width: '100%', justifyContent: 'flex-end' }}>
                <Button 
                  onClick={() => {
                    setCreateModalVisible(false);
                    form.resetFields();
                  }}
                  style={{ borderRadius: '6px' }}
                >
                  取消
                </Button>
                <Button 
                  type="primary" 
                  htmlType="submit" 
                  loading={loading}
                  style={{
                    borderRadius: '6px',
                    background: 'linear-gradient(135deg, #1890ff 0%, #096dd9 100%)',
                    border: 'none'
                  }}
                >
                  创建用户
                </Button>
              </Space>
            </Form.Item>
          </Form>
        </Modal>

        {/* 编辑用户模态框 */}
        <Modal
          title={
            <Space>
              <EditOutlined style={{ color: '#1890ff' }} />
              编辑用户信息
            </Space>
          }
          open={editModalVisible}
          onCancel={() => {
            setEditModalVisible(false);
            setSelectedUser(null);
            form.resetFields();
          }}
          footer={null}
          width={600}
          style={{ borderRadius: '12px' }}
        >
          <Form
            form={form}
            layout="vertical"
            onFinish={handleEditUser}
            style={{ marginTop: '24px' }}
          >
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                  name="username"
                  label="用户名"
                  rules={[{ required: true, message: '请输入用户名' }]}
                >
                  <Input 
                    placeholder="请输入用户名" 
                    style={{ borderRadius: '6px' }}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  name="email"
                  label="邮箱"
                  rules={[
                    { required: true, message: '请输入邮箱' },
                    { type: 'email', message: '请输入有效的邮箱地址' }
                  ]}
                >
                  <Input 
                    placeholder="请输入邮箱" 
                    style={{ borderRadius: '6px' }}
                  />
                </Form.Item>
              </Col>
            </Row>
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                  name="phone"
                  label="手机号"
                >
                  <Input 
                    placeholder="请输入手机号" 
                    style={{ borderRadius: '6px' }}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  name="role"
                  label="角色"
                  rules={[{ required: true, message: '请选择角色' }]}
                >
                  <Select 
                    placeholder="请选择角色"
                    style={{ borderRadius: '6px' }}
                  >
                    <Option value="admin">管理员</Option>
                    <Option value="manager">管理者</Option>
                    <Option value="user">普通用户</Option>
                    <Option value="viewer">访客</Option>
                  </Select>
                </Form.Item>
              </Col>
            </Row>
            <Form.Item
              name="status"
              label="状态"
              rules={[{ required: true, message: '请选择状态' }]}
            >
              <Select 
                placeholder="请选择状态"
                style={{ borderRadius: '6px' }}
              >
                <Option value="active">活跃</Option>
                <Option value="inactive">非活跃</Option>
                <Option value="suspended">已暂停</Option>
                <Option value="pending">待审核</Option>
              </Select>
            </Form.Item>
            <Form.Item style={{ marginBottom: 0, marginTop: '24px' }}>
              <Space style={{ width: '100%', justifyContent: 'flex-end' }}>
                <Button 
                  onClick={() => {
                    setEditModalVisible(false);
                    setSelectedUser(null);
                    form.resetFields();
                  }}
                  style={{ borderRadius: '6px' }}
                >
                  取消
                </Button>
                <Button 
                  type="primary" 
                  htmlType="submit" 
                  loading={loading}
                  style={{
                    borderRadius: '6px',
                    background: 'linear-gradient(135deg, #1890ff 0%, #096dd9 100%)',
                    border: 'none'
                  }}
                >
                  保存更改
                </Button>
              </Space>
            </Form.Item>
          </Form>
        </Modal>
      </div>

      {/* 自定义样式 */}
      <style jsx>{`
        .table-row-light {
          background-color: #fafafa;
        }
        .table-row-dark {
          background-color: #ffffff;
        }
        .ant-table-thead > tr > th {
          background: linear-gradient(135deg, #f0f2f5 0%, #e6f7ff 100%);
          border-bottom: 2px solid #1890ff;
          font-weight: 600;
          color: #262626;
        }
        .ant-table-tbody > tr:hover > td {
          background-color: #e6f7ff !important;
        }
        .ant-btn:hover {
          transform: translateY(-1px);
          transition: all 0.3s ease;
        }
        .ant-card {
          transition: all 0.3s ease;
        }
        .ant-input:focus,
        .ant-input-focused {
          border-color: #1890ff;
          box-shadow: 0 0 0 2px rgba(24, 144, 255, 0.2);
        }
        .ant-select:not(.ant-select-disabled):hover .ant-select-selector {
          border-color: #1890ff;
        }
        .ant-select-focused .ant-select-selector {
          border-color: #1890ff !important;
          box-shadow: 0 0 0 2px rgba(24, 144, 255, 0.2) !important;
        }
      `}</style>
    </div>
  );
};

export default EnhancedUserDashboard;