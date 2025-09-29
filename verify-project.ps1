# API Build Example 项目验证脚本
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

# 函数：执行命令并检查结果
function Execute-Command($command, $description) {
    Write-Info "正在$description..."
    Write-Info "命令: $command"
    
    try {
        Invoke-Expression $command
        Write-Info "$description成功!"
        return $true
    } catch {
        Write-Error "$description失败: $_"
        return $false
    }
}

# 开始验证过程
Write-Info "开始API Build Example项目验证过程..."

# 步骤1：安装依赖
Write-Info ""
Write-Info "========== 步骤1：安装依赖 =========="
$installResult = Execute-Command "npm run install:all" "安装所有依赖"
if (-not $installResult) {
    Write-Error "依赖安装失败，验证过程中止。"
    exit 1
}

# 步骤2：构建所有包
Write-Info ""
Write-Info "========== 步骤2：构建所有包 =========="
$buildResult = Execute-Command "npm run build" "构建所有包"
if (-not $buildResult) {
    Write-Error "构建失败，验证过程中止。"
    exit 1
}

# 步骤3：运行lint检查（如果有）
Write-Info ""
Write-Info "========== 步骤3：运行代码检查 =========="
# 检查是否有lint脚本
$packageJson = Get-Content -Path "package.json" -Raw | ConvertFrom-Json
if ($packageJson.scripts -and $packageJson.scripts.lint) {
    $lintResult = Execute-Command "npm run lint" "运行代码检查"
    if (-not $lintResult) {
        Write-Warning "代码检查失败，但继续验证过程。"
    }
} else {
    Write-Warning "项目中未找到lint脚本，跳过代码检查。"
}

# 步骤4：启动应用（作为后台进程）
Write-Info ""
Write-Info "========== 步骤4：启动应用 =========="

# 检查是否已有正在运行的进程
Write-Info "检查是否有正在运行的Node.js进程..."
$nodeProcesses = Get-Process -Name node -ErrorAction SilentlyContinue
if ($nodeProcesses) {
    Write-Warning "发现正在运行的Node.js进程，可能会影响验证结果。"
    Write-Warning "建议先停止所有Node.js进程，然后再次运行此脚本。"
}

# 在新的PowerShell窗口中启动应用
Write-Info "在新窗口中启动开发服务器..."
Start-Process powershell -ArgumentList "-NoExit -Command `"cd '$PWD'; npm start`""

# 等待服务器启动
Write-Info "等待服务器启动..."
Start-Sleep -Seconds 5

# 步骤5：检查服务器是否启动成功
Write-Info ""
Write-Info "========== 步骤5：验证服务器状态 =========="

# 尝试访问服务器
try {
    $response = Invoke-WebRequest -Uri "http://localhost:3001" -TimeoutSec 5 -UseBasicParsing
    if ($response.StatusCode -eq 200) {
        Write-Info "服务器访问成功！状态码: 200"
        $serverRunning = $true
    } else {
        Write-Warning "服务器返回非200状态码: $($response.StatusCode)"
        $serverRunning = $false
    }
} catch {
    Write-Error "无法访问服务器: $_"
    $serverRunning = $false
}

# 显示验证结果摘要
Write-Info ""
Write-Info "========== 验证结果摘要 =========="

if ($installResult -and $buildResult -and $serverRunning) {
    Write-Host -ForegroundColor Green "🎉 项目验证成功！所有检查都已通过。"
    Write-Info "您的API Build Example项目结构已优化并可以正常运行。"
    Write-Info "开发服务器正在 http://localhost:3001 运行。"
    Write-Info "您可以在浏览器中访问该地址查看应用。"
} else {
    Write-Host -ForegroundColor Red "❌ 项目验证未完全通过！"
    Write-Warning "请检查上面的错误信息，并根据 IMPLEMENTATION-PLAN.md 文档进行修复。"
    
    if (-not $installResult) {
        Write-Warning "- 依赖安装失败"
    }
    if (-not $buildResult) {
        Write-Warning "- 项目构建失败"
    }
    if (-not $serverRunning) {
        Write-Warning "- 服务器启动失败或无法访问"
    }
    
    Write-Info "建议检查以下几点："
    Write-Info "1. 所有导入路径是否正确"
    Write-Info "2. 所有依赖是否已正确安装"
    Write-Info "3. 是否有语法错误或类型错误"
    Write-Info "4. 是否有端口冲突"
}

Write-Info ""
Write-Info "验证脚本执行完成！"