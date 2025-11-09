# 导航配置说明

## 概述

本目录包含应用的导航配置文件，您可以通过修改这些配置文件来自定义左侧导航栏的内容。

## 配置文件

### navigationConfig.js

这是主要的导航配置文件，包含两个主要配置：

#### NAVIGATION_CONFIG
主导航菜单配置，每个菜单项包含以下属性：

```javascript
{
  text: '显示文本',        // 菜单项显示的文本
  icon: IconComponent,    // Material-UI 图标组件
  path: '/路径',          // 点击后跳转的路径
  description: '描述'     // 菜单项的描述（可选）
}
```

#### HOME_MENU_CONFIG
首页下拉菜单配置，每个菜单项包含以下属性：

```javascript
{
  text: '显示文本',        // 菜单项显示的文本
  path: '/路径',          // 点击后跳转的路径
  description: '描述'     // 菜单项的描述（可选）
}
```

## 如何修改导航

### 1. 添加新的导航项

在 `NAVIGATION_CONFIG` 数组中添加新的对象：

```javascript
{
  text: '新功能',
  icon: NewIcon,  // 需要先从 @material-ui/icons 导入
  path: '/new-feature',
  description: '这是一个新功能'
}
```

### 2. 修改现有导航项

直接修改 `NAVIGATION_CONFIG` 数组中对应的对象属性。

### 3. 删除导航项

从 `NAVIGATION_CONFIG` 数组中删除对应的对象。

### 4. 调整导航顺序

在 `NAVIGATION_CONFIG` 数组中调整对象的顺序。

## 可用图标

常用的 Material-UI 图标：

- `HomeIcon` - 首页
- `MenuBookIcon` - 目录/文档
- `CodeIcon` - 代码/开发
- `StorageIcon` - 存储/数据库
- `DashboardIcon` - 仪表板
- `PeopleIcon` - 用户/人员
- `SettingsIcon` - 设置
- `AnalyticsIcon` - 分析
- `SecurityIcon` - 安全
- `NotificationsIcon` - 通知

更多图标请参考：https://material-ui.com/components/material-icons/

## 注意事项

1. 修改配置后，开发服务器会自动重新加载
2. 确保路径对应的页面组件已经在 App.js 中配置了路由
3. 图标组件需要先从 `@material-ui/icons` 导入
4. 建议保持导航项数量适中，避免导航栏过于拥挤

## 示例

添加一个"帮助中心"导航项：

1. 在 `navigationConfig.js` 中导入图标：
```javascript
import { Help as HelpIcon } from '@material-ui/icons';
```

2. 在 `NAVIGATION_CONFIG` 数组中添加：
```javascript
{
  text: '帮助中心',
  icon: HelpIcon,
  path: '/help',
  description: '获取帮助和支持'
}
```

3. 确保在 App.js 中添加了对应的路由配置。