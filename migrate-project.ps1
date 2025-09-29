# API Build Example 项目结构优化迁移脚本
# Windows PowerShell 脚本

# 设置严格模式
Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

# 定义颜色常量
$GREEN = "\e[32m"
$YELLOW = "\e[33m"
$RED = "\e[31m"
$RESET = "\e[0m"

# 函数：显示信息
function Write-Info($message) {
    Write-Host -ForegroundColor Green "[INFO] $message"
}

# 函数：显示警告
function Write-Warning($message) {
    Write-Host -ForegroundColor Yellow "[WARNING] $message"
}

# 函数：显示错误
function Write-Error($message) {
    Write-Host -ForegroundColor Red "[ERROR] $message"
}

# 函数：创建目录
function Create-Directory($path) {
    if (-not (Test-Path $path)) {
        Write-Info "创建目录: $path"
        New-Item -ItemType Directory -Path $path -Force | Out-Null
    }
}

# 函数：复制文件
function Copy-Files($source, $destination) {
    if (Test-Path $source) {
        Write-Info "复制文件: $source -> $destination"
        Copy-Item -Path $source -Destination $destination -Recurse -Force
    } else {
        Write-Warning "源文件不存在: $source"
    }
}

# 函数：创建文件
function Create-File($path, $content) {
    Write-Info "创建文件: $path"
    $content | Out-File -FilePath $path -Encoding utf8 -Force
}

# 开始迁移过程
Write-Info "开始API Build Example项目结构优化迁移过程..."
Write-Info "请确保已备份当前项目！"

# 暂停让用户确认
Read-Host "按Enter键继续，按Ctrl+C取消..."

# 阶段1：准备工作
Write-Info ""
Write-Info "========== 阶段1：准备工作 =========="

# 创建需要的目录
Create-Directory "apps/main-app/src/pages"
Create-Directory "apps/main-app/src/components"
Create-Directory "apps/main-app/src/contexts"
Create-Directory "apps/main-app/src/hoc"
Create-Directory "apps/main-app/src/i18n"
Create-Directory "apps/main-app/src/i18n/locales"
Create-Directory "packages/api-management/src/components"
Create-Directory "packages/dataset-management/src/components"
Create-Directory "packages/join-operations/src/components"
Create-Directory "packages/config-utils/src/services"
Create-Directory "packages/config-utils/src/utils"
Create-Directory "packages/config-utils/src/constants"
Create-Directory "packages/config-utils/src/config"
Create-Directory "packages/config-utils/src/hooks"
Create-Directory "packages/shared-ui/src/components"
Create-Directory "packages/shared-ui/src/layout"
Create-Directory "temp/backup"

# 阶段2：代码迁移
Write-Info ""
Write-Info "========== 阶段2：代码迁移 =========="

# 2.1 迁移到 config-utils 包
Write-Info ""
Write-Info "迁移到 config-utils 包..."

Copy-Files "src/services/*.js" "packages/config-utils/src/services/"
Copy-Files "src/utils/*.js" "packages/config-utils/src/utils/"
Copy-Files "src/constants/*.js" "packages/config-utils/src/constants/"
Copy-Files "src/config/*.js" "packages/config-utils/src/config/"
Copy-Files "src/hooks/*.js" "packages/config-utils/src/hooks/"

# 更新 config-utils 的 index.js
$configUtilsIndexContent = @'
export * from './utils/index.js';
export * from './constants/apiCategories.js';
export * from './config/apiPageConfig.js';
export * from './config/datasetPageConfig.js';
export * from './config/filterConfigs.js';
export * from './config/marketConfig.js';

// Services
export { default as apiBuilderService } from './services/ApiBuilderService.js';
export { default as datasetService } from './services/DatasetManagementService.js';
export { default as databaseConnectionService } from './services/DatabaseConnectionService.js';
export { default as databaseTableService } from './services/DatabaseTableService.js';
export { default as featureFlagService } from './services/FeatureFlagService.js';
export { default as parameterDemoService } from './services/ParameterDemoService.js';

// Hooks
export { default as useHomePage } from './hooks/useHomePage.js';
export { default as useI18n } from './hooks/useI18n.js';
export { default as usePermission } from './hooks/usePermission.js';
'@

Create-File "packages/config-utils/src/index.js" $configUtilsIndexContent

# 创建 utils/index.js
$utilsIndexContent = @'
export { default as apiBuilderAdapter } from './apiBuilderAdapter.js';
export { default as apiRequestGenerator } from './apiRequestGenerator.js';
export { default as consoleWarningFilter } from './console-warning-filter.js';
export { default as ethereumProtection } from './ethereum-protection.js';
export { default as ethereumShim } from './ethereum-shim.js';
'@

Create-File "packages/config-utils/src/utils/index.js" $utilsIndexContent

# 2.2 迁移到 shared-ui 包
Write-Info ""
Write-Info "迁移到 shared-ui 包..."

Copy-Files "src/components/common/*.js" "packages/shared-ui/src/components/"
Copy-Files "src/components/layout/*.js" "packages/shared-ui/src/layout/"
Copy-Files "src/components/ErrorBoundary.js" "packages/shared-ui/src/"
Copy-Files "src/components/FeatureGuard.js" "packages/shared-ui/src/"
Copy-Files "src/components/Layout.js" "packages/shared-ui/src/"
Copy-Files "src/components/Navigation.js" "packages/shared-ui/src/"
Copy-Files "src/components/Toast.js" "packages/shared-ui/src/"
Copy-Files "src/components/UniversalFilter.js" "packages/shared-ui/src/"
Copy-Files "src/components/auth/*.js" "packages/shared-ui/src/components/"

# 更新 shared-ui 的 index.js
$sharedUiIndexContent = @'
export { default as ErrorBoundary } from './ErrorBoundary.js';
export { default as FeatureGuard } from './FeatureGuard.js';
export { default as Layout } from './Layout.js';
export { default as Navigation } from './Navigation.js';
export { default as Toast } from './Toast.js';
export { default as UniversalFilter } from './UniversalFilter.js';

// Common components
export { default as CardGridPanel } from './components/CardGridPanel.js';
export { default as CategoryTreePanel } from './components/CategoryTreePanel.js';
export { default as FilterPanel } from './components/FilterPanel.js';
export { default as ManagementLayout } from './components/ManagementLayout.js';
export { default as ManagementPageHeader } from './components/ManagementPageHeader.js';

// Auth components
export { default as PermissionButton } from './components/PermissionButton.js';
export { default as ProtectedRoute } from './components/ProtectedRoute.js';

// Layout components
export { default as MainLayout } from './layout/Layout.js';
'@

Create-File "packages/shared-ui/src/index.js" $sharedUiIndexContent

# 2.3 迁移到 api-management 包
Write-Info ""
Write-Info "迁移到 api-management 包..."

Copy-Files "src/components/ApiBuilder.js" "packages/api-management/src/"
Copy-Files "src/components/ApiList.js" "packages/api-management/src/"
Copy-Files "src/components/ApiDetailDialog.js" "packages/api-management/src/"
Copy-Files "src/components/ApiFilter.js" "packages/api-management/src/"
Copy-Files "src/components/CategoryCascader.js" "packages/api-management/src/"
Copy-Files "src/components/LeafCategoryCascader.js" "packages/api-management/src/"
Copy-Files "src/components/ApiBatchCreator.js" "packages/api-management/src/"
Copy-Files "src/components/ApiDescription.js" "packages/api-management/src/"
Copy-Files "src/components/ApiDetailsEditor.js" "packages/api-management/src/"
Copy-Files "src/components/ApiImportDialog.js" "packages/api-management/src/"
Copy-Files "src/components/ApiLineage.js" "packages/api-management/src/"
Copy-Files "src/components/ApiSubscriptionDialog.js" "packages/api-management/src/"
Copy-Files "src/components/ApiTotalStats.js" "packages/api-management/src/"
Copy-Files "src/components/ApiUploadForm.js" "packages/api-management/src/"
Copy-Files "src/components/ApiCategoryList/index.jsx" "packages/api-management/src/components/"
Copy-Files "src/components/DatasetApiRelationship.js" "packages/api-management/src/"

# 更新 api-management 的 index.js
$apiManagementIndexContent = @'
export { default as ApiBuilder } from './ApiBuilder.js';
export { default as ApiList } from './ApiList.js';
export { default as ApiDetailDialog } from './ApiDetailDialog.js';
export { default as ApiFilter } from './ApiFilter.js';
export { default as CategoryCascader } from './CategoryCascader.js';
export { default as LeafCategoryCascader } from './LeafCategoryCascader.js';
export { default as ApiBatchCreator } from './ApiBatchCreator.js';
export { default as ApiDescription } from './ApiDescription.js';
export { default as ApiDetailsEditor } from './ApiDetailsEditor.js';
export { default as ApiImportDialog } from './ApiImportDialog.js';
export { default as ApiLineage } from './ApiLineage.js';
export { default as ApiSubscriptionDialog } from './ApiSubscriptionDialog.js';
export { default as ApiTotalStats } from './ApiTotalStats.js';
export { default as ApiUploadForm } from './ApiUploadForm.js';
export { default as ApiCategoryList } from './components/index.jsx';
export { default as DatasetApiRelationship } from './DatasetApiRelationship.js';
'@

Create-File "packages/api-management/src/index.js" $apiManagementIndexContent

# 2.4 迁移到 dataset-management 包
Write-Info ""
Write-Info "迁移到 dataset-management 包..."

Copy-Files "src/components/DatasetCreationWizard.js" "packages/dataset-management/src/"
Copy-Files "src/components/DatasetDetailDialog.js" "packages/dataset-management/src/"
Copy-Files "src/components/DatasetFilter.js" "packages/dataset-management/src/"
Copy-Files "src/components/DatasetGlobalSearch.js" "packages/dataset-management/src/"
Copy-Files "src/components/DatasetSearchResultDialog.js" "packages/dataset-management/src/"
Copy-Files "src/components/DatasetUploadDialog.js" "packages/dataset-management/src/"
Copy-Files "src/components/JsonTableDisplay.js" "packages/dataset-management/src/"
Copy-Files "src/components/TableToDatasetBinding.js" "packages/dataset-management/src/"

# 更新 dataset-management 的 index.js
$datasetManagementIndexContent = @'
export { default as DatasetCreationWizard } from './DatasetCreationWizard.js';
export { default as DatasetDetailDialog } from './DatasetDetailDialog.js';
export { default as DatasetFilter } from './DatasetFilter.js';
export { default as DatasetGlobalSearch } from './DatasetGlobalSearch.js';
export { default as DatasetSearchResultDialog } from './DatasetSearchResultDialog.js';
export { default as DatasetUploadDialog } from './DatasetUploadDialog.js';
export { default as JsonTableDisplay } from './JsonTableDisplay.js';
export { default as TableToDatasetBinding } from './TableToDatasetBinding.js';
'@

Create-File "packages/dataset-management/src/index.js" $datasetManagementIndexContent

# 2.5 迁移到 join-operations 包
Write-Info ""
Write-Info "迁移到 join-operations 包..."

Copy-Files "src/components/JoinTablesBuilder.js" "packages/join-operations/src/"
Copy-Files "src/components/ParameterSelection.js" "packages/join-operations/src/"
Copy-Files "src/components/SqlEditor.js" "packages/join-operations/src/"
Copy-Files "src/components/TableSelection.js" "packages/join-operations/src/"
Copy-Files "src/components/VisualJoinBuilder.js" "packages/join-operations/src/"
Copy-Files "src/components/DataLineageGraph.js" "packages/join-operations/src/"
Copy-Files "src/components/EditableParameterTable.js" "packages/join-operations/src/"
Copy-Files "src/components/InteractiveEmployeeTable.js" "packages/join-operations/src/"

# 更新 join-operations 的 index.js
$joinOperationsIndexContent = @'
export { default as JoinTablesBuilder } from './JoinTablesBuilder.js';
export { default as ParameterSelection } from './ParameterSelection.js';
export { default as SqlEditor } from './SqlEditor.js';
export { default as TableSelection } from './TableSelection.js';
export { default as VisualJoinBuilder } from './VisualJoinBuilder.js';
export { default as DataLineageGraph } from './DataLineageGraph.js';
export { default as EditableParameterTable } from './EditableParameterTable.js';
export { default as InteractiveEmployeeTable } from './InteractiveEmployeeTable.js';
'@

Create-File "packages/join-operations/src/index.js" $joinOperationsIndexContent

# 2.6 迁移到 state-management 包
Write-Info ""
Write-Info "迁移到 state-management 包..."

Copy-Files "src/redux/*" "packages/state-management/src/redux/"

# 更新 state-management 的 index.js
$stateManagementIndexContent = @'
export { default as store } from './redux/store.js';

// Export all slices
export * from './redux/slices/uiSlice.js';
export * from './redux/slices/apiSlice.js';
export * from './redux/slices/authSlice.js';
export * from './redux/slices/connectionSlice.js';
export * from './redux/slices/datasetSlice.js';
export * from './redux/slices/notificationSlice.js';
export * from './redux/slices/subscriptionSlice.js';

// Export auth sub-slices
export * from './redux/slices/auth/userSlice.js';
export * from './redux/slices/auth/permissionSlice.js';
export * from './redux/slices/auth/userGroupSlice.js';
'@

Create-File "packages/state-management/src/index.js" $stateManagementIndexContent

# 2.7 更新 main-app 应用
Write-Info ""
Write-Info "更新 main-app 应用..."

Copy-Files "src/App.js" "apps/main-app/src/"
Copy-Files "src/index.js" "apps/main-app/src/"
Copy-Files "src/index.css" "apps/main-app/src/"
Copy-Files "src/theme.js" "apps/main-app/src/"
Copy-Files "src/pages/*" "apps/main-app/src/pages/"
Copy-Files "src/i18n/*" "apps/main-app/src/i18n/"
Copy-Files "src/i18n/locales/*" "apps/main-app/src/i18n/locales/"
Copy-Files "src/contexts/FeatureFlagContext.js" "apps/main-app/src/contexts/"
Copy-Files "src/hoc/withFeatureAccess.js" "apps/main-app/src/hoc/"
Copy-Files "src/examples/*" "apps/main-app/src/"
Copy-Files "src/stagewise-init.js" "apps/main-app/src/"

# 创建路由配置文件
$routesContent = @'
import React from 'react';
import { BrowserRouter, Route, Switch } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ApiCatalog from './pages/ApiCatalog';
import DatasetsPage from './pages/DatasetsPage';
import NotFoundPage from './pages/NotFoundPage';
import LoginPage from './pages/auth/LoginPage';
import UnauthorizedPage from './pages/admin/UnauthorizedPage';
import { ProtectedRoute } from '@api-build-example/shared-ui';

const Routes = () => {
  return (
    <BrowserRouter>
      <Switch>
        <Route path="/login" component={LoginPage} />
        <ProtectedRoute path="/api-catalog" component={ApiCatalog} />
        <ProtectedRoute path="/datasets" component={DatasetsPage} />
        <ProtectedRoute path="/admin/unauthorized" component={UnauthorizedPage} />
        <ProtectedRoute path="/" exact component={HomePage} />
        <Route component={NotFoundPage} />
      </Switch>
    </BrowserRouter>
  );
};

export default Routes;
'@

Create-File "apps/main-app/src/routes.js" $routesContent

# 更新 main-app 的 App.js
$appJsContent = @'
import React from 'react';
import { Provider } from 'react-redux';
import Routes from './routes';
import { store } from '@api-build-example/state-management';
import { ThemeProvider } from '@material-ui/core/styles';
import CssBaseline from '@material-ui/core/CssBaseline';
import { I18nProvider } from './i18n';
import theme from './theme';

function App() {
  return (
    <Provider store={store}>
      <I18nProvider>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <Routes />
        </ThemeProvider>
      </I18nProvider>
    </Provider>
  );
}

export default App;
'@

Create-File "apps/main-app/src/App.js" $appJsContent

# 更新 main-app 的 index.js
$indexJsContent = @'
import React from 'react';
import ReactDOM from 'react-dom';
import './index.css';
import App from './App';
import './stagewise-init';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);
'@

Create-File "apps/main-app/src/index.js" $indexJsContent

# 阶段3：修复导入路径（提示用户）
Write-Info ""
Write-Info "========== 阶段3：导入路径修复 =========="
Write-Warning "注意：迁移脚本已完成文件复制，但您还需要手动修复所有文件中的导入路径！"
Write-Warning "建议按照 IMPLEMENTATION-PLAN.md 文档中的指导，系统地检查和修复导入路径。"
Write-Warning "关键修复点："
Write-Warning "1. 将所有 '../services/xxx' 替换为 '@api-build-example/config-utils'"
Write-Warning "2. 将所有 '../components/xxx' 替换为相应的包导入"
Write-Warning "3. 将所有 '../redux/xxx' 替换为 '@api-build-example/state-management'"

# 阶段4：构建和测试（提示用户）
Write-Info ""
Write-Info "========== 阶段4：构建和测试 =========="
Write-Info "迁移完成后，请执行以下命令进行构建和测试："
Write-Info "  npm run install:all  # 安装所有依赖"
Write-Info "  npm run build        # 构建所有包"
Write-Info "  npm start           # 启动应用"

# 阶段5：清理（提示用户）
Write-Info ""
Write-Info "========== 阶段5：清理和优化 =========="
Write-Warning "测试通过后，您可以执行以下命令清理旧文件："
Write-Warning "  mv src temp/backup/  # 备份并移走旧的src目录"
Write-Warning "  del *backup.js /s    # 删除所有备份文件"

Write-Info ""
Write-Info "项目结构迁移脚本执行完成！"
Write-Warning "请仔细阅读 IMPLEMENTATION-PLAN.md 文档，完成后续的导入路径修复和测试工作。"