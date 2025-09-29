/**
 * 导航组件的类型定义和接口
 */

/**
 * 菜单项类型定义
 * @typedef {Object} MenuItem
 * @property {string} text - 菜单项文本
 * @property {React.ComponentType} icon - 菜单项图标组件
 * @property {string} path - 菜单项路径
 * @property {string} [description] - 菜单项描述
 * @property {string} [module] - 关联的模块名称
 * @property {string} [permission] - 所需权限
 * @property {string} [translationKey] - 翻译键
 * @property {string} [descriptionKey] - 描述翻译键
 */

/**
 * 通知项类型定义
 * @typedef {Object} NotificationItem
 * @property {string|number} id - 通知ID
 * @property {string} title - 通知标题
 * @property {string} content - 通知内容
 * @property {string} time - 通知时间
 * @property {boolean} seen - 是否已读
 * @property {string} [type] - 通知类型
 * @property {string} [action] - 操作链接
 */

/**
 * 头部配置类型定义
 * @typedef {Object} HeaderConfig
 * @property {string} [title] - 应用标题
 * @property {string} [subtitle] - 应用副标题
 * @property {boolean} [showNotifications] - 是否显示通知
 * @property {boolean} [showLanguageSwitch] - 是否显示语言切换
 * @property {boolean} [showHelp] - 是否显示帮助
 * @property {boolean} [showProfile] - 是否显示用户菜单
 * @property {Function} [onNotificationClick] - 通知点击回调
 * @property {Function} [onLanguageChange] - 语言切换回调
 * @property {Function} [onHelpClick] - 帮助点击回调
 * @property {Function} [onProfileClick] - 用户菜单点击回调
 */

/**
 * 侧边栏配置类型定义
 * @typedef {Object} SidebarConfig
 * @property {MenuItem[]} menuItems - 菜单项列表
 * @property {MenuItem[]} [adminMenuItems] - 管理员菜单项列表
 * @property {boolean} [collapsible] - 是否可折叠
 * @property {boolean} [defaultCollapsed] - 默认是否折叠
 * @property {Function} [onMenuItemClick] - 菜单项点击回调
 * @property {Function} [isModuleEnabled] - 模块启用检查函数
 * @property {Function} [checkPermission] - 权限检查函数
 * @property {Function} [isAdmin] - 管理员检查函数
 */

/**
 * 导航布局配置类型定义
 * @typedef {Object} NavigationLayoutConfig
 * @property {HeaderConfig} headerConfig - 头部配置
 * @property {SidebarConfig} sidebarConfig - 侧边栏配置
 * @property {boolean} [isMobile] - 是否移动端
 * @property {React.ReactNode} children - 子组件
 */

/**
 * 语言选项类型定义
 * @typedef {Object} LanguageOption
 * @property {string} code - 语言代码
 * @property {string} name - 语言名称
 * @property {string} nativeName - 本地语言名称
 * @property {React.ComponentType} [icon] - 语言图标
 */

/**
 * 用户信息类型定义
 * @typedef {Object} UserInfo
 * @property {string|number} id - 用户ID
 * @property {string} name - 用户名称
 * @property {string} [email] - 用户邮箱
 * @property {string} [avatar] - 用户头像URL
 * @property {string[]} [roles] - 用户角色
 * @property {string[]} [permissions] - 用户权限
 */

// 导出类型定义（用于JSDoc）
export const Types = {
  MenuItem: 'MenuItem',
  NotificationItem: 'NotificationItem',
  HeaderConfig: 'HeaderConfig',
  SidebarConfig: 'SidebarConfig',
  NavigationLayoutConfig: 'NavigationLayoutConfig',
  LanguageOption: 'LanguageOption',
  UserInfo: 'UserInfo'
};