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
  message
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
  ExclamationCircleOutlined
} from '@ant-design/icons';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsers, createUser, updateUser, deleteUser } from '../slices/userBackendSlice';
import { modeConfig } from '@api-build-example/config-utils/modeConfig';

const { Title, Text } = Typography;
const { Search } = Input;
const { Option } = Select;
const { RangePicker } = DatePicker;

// 用户状态配置
const USER_STATUS_CONFIG = {
  active: {
    color: 'success',
    icon: <CheckCircleOutlined />,
    text: '活跃'
  },
  inactive: {
    color: 'default',
    icon: <CloseCircleOutlined />,
    text: '非活跃'
  },
  suspended: {
    color: 'error',
    icon: <ExclamationCircleOutlined />,
    text: '已暂停'
  },
  pending: {
    color: 'processing',
    icon: <ClockCircleOutlined />,
    text: '待审核'
  }
};

// 角色配置
const ROLE_CONFIG = {
  admin: {
    color: 'red',
    icon: <CrownOutlined />,
    text: '管理员'
  },
  manager: {
    color: 'orange',
    icon: <SafetyCertificateOutlined />,
    text: '管理者'
  },
  user: {
    color: 'blue',
    icon: <UserOutlined />,
    text: '普通用户'
  },
  viewer: {
    color: 'green',
    icon: <TeamOutlined />,
    text: '访客'
  }
};

const UserDashboard = () => {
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

  // 表格列配置
  const columns = [
    {
      title: '用户信息',
      key: 'userInfo',
      width: 200,
      render: (_, record) => (
        <Space>
          <Avatar 
            size="large" 
            src={record.avatar}
            icon={<UserOutlined />}
            style={{ backgroundColor: record.status === 'active' ? '#52c41a' : '#d9d9d9' }}
          />
          <div>
            <div style={{ fontWeight: 500, fontSize: '14px' }}>{record.username}</div>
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
      width: 200,
      render: (_, record) => (
        <Space direction="vertical" size={2}>
          <Space size={4}>
            <MailOutlined style={{ color: '#1890ff', fontSize: '12px' }} />
            <Text style={{ fontSize: '12px' }}>{record.email}</Text>
          </Space>
          {record.phone && (
            <Space size={4}>
              <PhoneOutlined style={{ color: '#52c41a', fontSize: '12px' }} />
              <Text style={{ fontSize: '12px' }}>{record.phone}</Text>
            </Space>
          )}
        </Space>
      )
    },
    {
      title: '角色',
      dataIndex: 'role',
      key: 'role',
      width: 100,
      render: (role) => {
        const config = ROLE_CONFIG[role] || { color: 'default', icon: null, text: role };
        return (
          <Tag color={config.color} icon={config.icon}>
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
          <Tag color={config.color} icon={config.icon}>
            {config.text}
          </Tag>
        );
      }
    },
    {
      title: '权限',
      key: 'permissions',
      width: 150,
      render: (_, record) => (
        <Space wrap>
          {record.permissions?.slice(0, 3).map(permission => (
            <Tag key={permission} size="small" color="blue">
              {permission}
            </Tag>
          ))}
          {record.permissions?.length > 3 && (
            <Tooltip title={record.permissions.slice(3).join(', ')}>
              <Tag size="small" color="default">
                +{record.permissions.length - 3}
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
      width: 120,
      render: (date) => {
        if (!date) return <Text type="secondary">从未登录</Text>;
        const loginDate = new Date(date);
        const now = new Date();
        const diffDays = Math.floor((now - loginDate) / (1000 * 60 * 60 * 24));
        
        return (
          <Space>
            <CalendarOutlined style={{ color: '#666', fontSize: '12px' }} />
            <div>
              <Text style={{ fontSize: '12px' }}>
                {loginDate.toLocaleDateString('zh-CN')}
              </Text>
              <br />
              <Text type="secondary" style={{ fontSize: '11px' }}>
                {diffDays === 0 ? '今天' : `${diffDays}天前`}
              </Text>
            </div>
          </Space>
        );
      }
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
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
      title: '用户总数',
      value: stats?.total || 0,
      icon: <UserOutlined style={{ color: '#1890ff' }} />,
      color: '#1890ff'
    },
    {
      title: '活跃用户',
      value: stats?.active || 0,
      icon: <CheckCircleOutlined style={{ color: '#52c41a' }} />,
      color: '#52c41a'
    },
    {
      title: '管理员',
      value: stats?.admins || 0,
      icon: <CrownOutlined style={{ color: '#f5222d' }} />,
      color: '#f5222d'
    },
    {
      title: '今日新增',
      value: stats?.todayNew || 0,
      icon: <TeamOutlined style={{ color: '#fa8c16' }} />,
      color: '#fa8c16'
    }
  ];

  return (
    <div style={{ padding: '24px', background: '#f5f5f5', minHeight: '100vh' }}>
      {/* 页面标题 */}
      <div style={{ marginBottom: '24px' }}>
        <Title level={2} style={{ margin: 0, color: '#262626' }}>
          <TeamOutlined style={{ marginRight: '8px', color: '#1890ff' }} />
          用户管理中心
        </Title>
        <Text type="secondary">
          管理系统用户和权限设置 • 当前模式: 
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
                placeholder="搜索用户名、邮箱或手机号"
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
                <Option value="inactive">非活跃</Option>
                <Option value="suspended">已暂停</Option>
                <Option value="pending">待审核</Option>
              </Select>
              <Select
                value={roleFilter}
                onChange={setRoleFilter}
                style={{ width: 120 }}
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
                style={{ width: 240 }}
              />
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
                onClick={() => setCreateModalVisible(true)}
                style={{
                  borderRadius: '6px',
                  boxShadow: '0 2px 4px rgba(24,144,255,0.3)'
                }}
              >
                新建用户
              </Button>
            </Space>
          </Col>
        </Row>
      </Card>

      {/* 用户列表 */}
      <Card
        style={{
          borderRadius: '8px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          border: 'none'
        }}
      >
        <Table
          columns={columns}
          dataSource={users?.data || []}
          loading={loading}
          rowKey="id"
          pagination={{
            current: users?.pagination?.page || 1,
            pageSize: users?.pagination?.limit || 10,
            total: users?.pagination?.total || 0,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => `第 ${range[0]}-${range[1]} 条，共 ${total} 条`,
            pageSizeOptions: ['10', '20', '50', '100']
          }}
          locale={{
            emptyText: (
              <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                description="暂无用户数据"
              >
                <Button 
                  type="primary" 
                  icon={<PlusOutlined />}
                  onClick={() => setCreateModalVisible(true)}
                >
                  创建第一个用户
                </Button>
              </Empty>
            )
          }}
          scroll={{ x: 1200 }}
        />
      </Card>

      {/* 创建用户模态框 */}
      <Modal
        title="创建新用户"
        open={createModalVisible}
        onCancel={() => {
          setCreateModalVisible(false);
          form.resetFields();
        }}
        footer={null}
        width={600}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleCreateUser}
        >
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="username"
                label="用户名"
                rules={[{ required: true, message: '请输入用户名' }]}
              >
                <Input placeholder="请输入用户名" />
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
                <Input placeholder="请输入邮箱" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="phone"
                label="手机号"
              >
                <Input placeholder="请输入手机号" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="role"
                label="角色"
                rules={[{ required: true, message: '请选择角色' }]}
              >
                <Select placeholder="请选择角色">
                  <Option value="user">普通用户</Option>
                  <Option value="manager">管理者</Option>
                  <Option value="admin">管理员</Option>
                  <Option value="viewer">访客</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>
          <Form.Item
            name="password"
            label="密码"
            rules={[{ required: true, message: '请输入密码' }]}
          >
            <Input.Password placeholder="请输入密码" />
          </Form.Item>
          <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
            <Space>
              <Button onClick={() => {
                setCreateModalVisible(false);
                form.resetFields();
              }}>
                取消
              </Button>
              <Button type="primary" htmlType="submit" loading={loading}>
                创建用户
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>

      {/* 编辑用户模态框 */}
      <Modal
        title="编辑用户"
        open={editModalVisible}
        onCancel={() => {
          setEditModalVisible(false);
          setSelectedUser(null);
          form.resetFields();
        }}
        footer={null}
        width={600}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleEditUser}
        >
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="username"
                label="用户名"
                rules={[{ required: true, message: '请输入用户名' }]}
              >
                <Input placeholder="请输入用户名" />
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
                <Input placeholder="请输入邮箱" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="phone"
                label="手机号"
              >
                <Input placeholder="请输入手机号" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="role"
                label="角色"
                rules={[{ required: true, message: '请选择角色' }]}
              >
                <Select placeholder="请选择角色">
                  <Option value="user">普通用户</Option>
                  <Option value="manager">管理者</Option>
                  <Option value="admin">管理员</Option>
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
            <Select placeholder="请选择状态">
              <Option value="active">活跃</Option>
              <Option value="inactive">非活跃</Option>
              <Option value="suspended">已暂停</Option>
              <Option value="pending">待审核</Option>
            </Select>
          </Form.Item>
          <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
            <Space>
              <Button onClick={() => {
                setEditModalVisible(false);
                setSelectedUser(null);
                form.resetFields();
              }}>
                取消
              </Button>
              <Button type="primary" htmlType="submit" loading={loading}>
                更新用户
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default UserDashboard;