# Navigation Components

一个用于构建导航界面的React组件库，包含头部导航栏、侧边导航栏和完整的导航布局组件。

## 安装

```bash
npm install @api-platform/navigation-components
```

## 组件

### NavigationLayout

完整的导航布局组件，整合了头部导航栏和侧边导航栏。

```jsx
import { NavigationLayout } from '@api-platform/navigation-components';

function App() {
  return (
    <NavigationLayout
      title="API 平台"
      menuItems={menuItems}
      adminMenuItems={adminMenuItems}
      currentPath={location.pathname}
      onNavigate={handleNavigate}
      onLanguageChange={handleLanguageChange}
      translate={translate}
    >
      <YourMainContent />
    </NavigationLayout>
  );
}
```

### AppHeader

头部导航栏组件，包含标题、通知、语言切换、帮助和用户菜单。

```jsx
import { AppHeader } from '@api-platform/navigation-components';

<AppHeader
  title="API 平台"
  drawerOpen={drawerOpen}
  onDrawerToggle={handleDrawerToggle}
  notifications={notifications}
  unseenCount={unseenCount}
  currentLanguage={currentLanguage}
  onLanguageChange={handleLanguageChange}
  translate={translate}
/>
```

### SideNavigation

侧边导航栏组件，支持多级菜单和权限控制。

```jsx
import { SideNavigation } from '@api-platform/navigation-components';

<SideNavigation
  open={drawerOpen}
  menuItems={menuItems}
  adminMenuItems={adminMenuItems}
  currentPath={currentPath}
  onNavigate={handleNavigate}
  permissions={permissions}
  enabledModules={enabledModules}
  translate={translate}
/>
```

## 属性说明

### NavigationLayout Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| children | ReactNode | - | 主内容区域 |
| title | string | 'API 平台' | 应用标题 |
| subtitle | string | '服务账号: api-service' | 应用副标题 |
| menuItems | MenuItem[] | [] | 主菜单项 |
| adminMenuItems | MenuItem[] | [] | 管理员菜单项 |
| notifications | NotificationItem[] | [] | 通知列表 |
| currentPath | string | '/' | 当前路径 |
| currentLanguage | string | 'zh' | 当前语言 |
| unseenCount | number | 0 | 未读通知数量 |
| permissions | object | {} | 用户权限 |
| enabledModules | object | {} | 启用的模块 |
| isAdmin | boolean | false | 是否管理员 |
| onNavigate | function | - | 导航事件处理 |
| onLanguageChange | function | - | 语言切换事件处理 |
| translate | function | - | 翻译函数 |

### MenuItem 类型

```javascript
{
  id: string,           // 唯一标识
  text: string,         // 显示文本
  textKey?: string,     // 国际化键值
  path: string,         // 路由路径
  icon: ReactElement,   // 图标组件
  children?: MenuItem[], // 子菜单
  permission?: string,  // 所需权限
  module?: string,      // 所属模块
  description?: string  // 描述信息
}
```

### NotificationItem 类型

```javascript
{
  id: string,      // 唯一标识
  title: string,   // 通知标题
  content: string, // 通知内容
  time: string,    // 时间
  type: string,    // 通知类型
  seen: boolean    // 是否已读
}
```

## 工具函数

### isPathActive

检查路径是否激活。

```javascript
import { isPathActive } from '@api-platform/navigation-components';

const active = isPathActive('/api/list', '/api');
```

### filterMenuItems

根据权限和模块过滤菜单项。

```javascript
import { filterMenuItems } from '@api-platform/navigation-components';

const filteredItems = filterMenuItems(menuItems, enabledModules, permissions);
```

### generateBreadcrumbs

生成面包屑导航。

```javascript
import { generateBreadcrumbs } from '@api-platform/navigation-components';

const breadcrumbs = generateBreadcrumbs(currentPath, menuItems, translate);
```

## 常量

### DRAWER_WIDTH

侧边栏宽度常量。

```javascript
import { DRAWER_WIDTH } from '@api-platform/navigation-components';
```

### DEFAULT_MENU_ITEMS

默认菜单项配置。

```javascript
import { DEFAULT_MENU_ITEMS } from '@api-platform/navigation-components';
```

## 样式定制

组件支持通过 `classes` 属性进行样式定制：

```jsx
<NavigationLayout
  classes={{
    header: {
      appBar: { backgroundColor: '#custom-color' }
    },
    sidebar: {
      drawerPaper: { backgroundColor: '#custom-sidebar-color' }
    },
    content: { padding: '20px' }
  }}
>
  <YourContent />
</NavigationLayout>
```

## 国际化支持

组件完全支持国际化，通过 `translate` 函数进行文本翻译：

```javascript
const translate = (key, params) => {
  // 你的翻译逻辑
  return translatedText;
};
```

## 许可证

MIT