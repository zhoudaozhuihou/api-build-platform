# @api-build-example/login

登录功能分包，为API管理平台提供完整的用户认证解决方案。

## 功能特性

- 现代化的登录界面，支持用户名/密码登录和单点登录
- 完整的国际化支持（中文/英文）
- 路由保护组件，确保未授权用户无法访问受保护页面
- 集成Redux状态管理
- 响应式设计，适配各种屏幕尺寸

## 安装

```bash
# 使用npm
npm install @api-build-example/login

# 使用yarn

yarn add @api-build-example/login
```

## 依赖

- react
- react-redux
- react-router-dom
- @material-ui/core
- @material-ui/icons
- @api-build-example/state-management

## 使用方法

### 1. 导入并使用登录页面

```jsx
import { BrowserRouter, Route, Switch } from 'react-router-dom';
import { LoginPage } from '@api-build-example/login';

function App() {
  return (
    <BrowserRouter>
      <Switch>
        <Route path="/login" component={LoginPage} />
        {/* 其他路由 */}
      </Switch>
    </BrowserRouter>
  );
}
```

### 2. 使用路由保护组件

```jsx
import { BrowserRouter, Route, Switch } from 'react-router-dom';
import { PrivateRoute } from '@api-build-example/login';
import Dashboard from './pages/Dashboard';
import AdminPanel from './pages/AdminPanel';

function App() {
  return (
    <BrowserRouter>
      <Switch>
        {/* 普通路由保护 */}
        <PrivateRoute path="/dashboard" component={Dashboard} />
        
        {/* 基于角色的路由保护 */}
        <PrivateRoute path="/admin" component={AdminPanel} roles={['admin']} />
        
        {/* 自定义重定向路径 */}
        <PrivateRoute 
          path="/settings"
          component={SettingsPage} 
          redirectPath="/custom-login"
        />
        
        {/* 其他路由 */}
      </Switch>
    </BrowserRouter>
  );
}
```

### 3. 使用国际化功能

```jsx
import { useI18n } from '@api-build-example/login';

function MyComponent() {
  const { translate, changeLanguage, currentLanguage } = useI18n();
  
  return (
    <div>
      <h1>{translate('login.title')}</h1>
      <button onClick={() => changeLanguage('zh')}>中文</button>
      <button onClick={() => changeLanguage('en')}>English</button>
      <p>当前语言: {currentLanguage}</p>
    </div>
  );
}
```

### 4. 使用国际化上下文提供者

```jsx
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { I18nProvider } from '@api-build-example/login';
import store from './store';
import AppContent from './AppContent';

// 自定义翻译（可选）
const customTranslations = {
  'login.title': {
    'zh': '自定义登录标题',
    'en': 'Custom Sign In Title'
  }
};

function App() {
  return (
    <Provider store={store}>
      <I18nProvider translations={customTranslations}>
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </I18nProvider>
    </Provider>
  );
}
```

## API 参考

### LoginPage 组件

现代化的登录页面组件，包含用户名/密码输入、表单验证、错误处理和单点登录选项。

**属性**：无特殊属性，可通过路由参数传递。

### PrivateRoute 组件

保护路由不被未授权用户访问的组件。

**属性**：
- `component`: 要渲染的React组件
- `roles`: (可选) 允许访问的角色数组
- `redirectPath`: (可选) 未授权时重定向的路径，默认为'/login'
- 其他标准React Router Route组件属性

### useI18n 钩子

提供国际化功能的自定义钩子。

**返回值**：
- `translate(key)`: 翻译函数，接收一个键名，返回对应语言的翻译文本
- `changeLanguage(lang)`: 切换语言的函数
- `currentLanguage`: 当前使用的语言
- `LOCALES`: 支持的语言常量对象

### I18nProvider 组件

提供国际化上下文的提供者组件。

**属性**：
- `children`: 子组件
- `translations`: (可选) 自定义翻译映射

## 自定义主题

登录页面使用了Material-UI的主题系统，可以通过覆盖CSS类来自定义样式。

## 注意事项

1. 确保在使用本包之前，已正确配置Redux store和react-router
2. 登录状态由@api-build-example/state-management包管理
3. 如需扩展翻译，可通过I18nProvider的translations属性提供自定义翻译

## 开发与构建

```bash
# 安装依赖
npm install

# 构建包
npm run build

# 发布包
npm publish
```

## 许可证

MIT