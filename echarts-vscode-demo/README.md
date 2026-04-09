## How to Run

```bash
cd echarts-vscode-demo
npm install
npm run compile
```

然后在 VS Code 中按 `F5` 启动调试，在新窗口中按 `Cmd + Shift + P` 输入 `Show ECharts Demo`。

## Services

| 服务 | 说明 | 类型 |
|------|------|------|
| ECharts Demo | 数据可视化图表展示 | VS Code Extension |

## 测试账号

无需账号

## 题目内容

VS Code 扩展开发 Demo，在 Webview 中集成 ECharts 实现数据可视化。

---

## 项目介绍

这是一个功能完整的 VS Code 扩展示例，展示如何在 Webview 面板中集成 ECharts 图表库，实现交互式数据可视化。项目采用模块化架构，包含完善的错误处理、日志系统和单元测试。

## 功能特性

- 📊 支持三种图表类型：柱状图、折线图、饼图
- 🎨 深色/浅色主题切换
- ⚙️ 用户可配置显示的图表类型
- 📝 完整的日志记录系统
- 🛡️ 全面的错误处理机制
- ✅ 单元测试覆盖

## 技术栈

- TypeScript
- VS Code Extension API
- ECharts 5.x
- Vitest（测试框架）

## 项目结构

```
echarts-vscode-demo/
├── src/
│   ├── extension.ts              # 扩展入口，注册命令和生命周期管理
│   ├── config.ts                 # 配置管理，读取用户设置
│   ├── logger.ts                 # 日志模块，使用 VS Code 输出通道
│   ├── charts/
│   │   ├── styles.ts             # 主题样式定义（深色/浅色）
│   │   └── chartOptions.ts       # ECharts 图表配置选项
│   ├── webview/
│   │   └── template.ts           # Webview HTML 模板生成
│   └── __tests__/
│       ├── styles.test.ts        # 样式模块测试
│       └── chartOptions.test.ts  # 图表配置测试
├── .vscode/
│   └── launch.json               # 调试配置
├── package.json                  # 扩展清单和依赖
├── tsconfig.json                 # TypeScript 配置
└── vitest.config.ts              # 测试配置
```

## 模块说明

### extension.ts - 扩展入口

- 注册 `echarts-demo.showChart` 和 `echarts-demo.showLog` 命令
- 管理 Webview 面板生命周期
- 监听配置变化并自动更新面板
- 包含 try-catch 错误处理

### config.ts - 配置管理

- 读取 VS Code 用户设置
- 提供配置变化监听器
- 支持的配置项：图表类型、主题、刷新间隔

### logger.ts - 日志系统

- 使用 VS Code OutputChannel 记录日志
- 支持普通日志和错误日志
- 带时间戳的格式化输出

### charts/ - 图表模块

- `styles.ts`: 定义深色和浅色主题的颜色变量和 CSS 样式
- `chartOptions.ts`: 生成 ECharts 配置对象，支持主题适配

### webview/ - 视图模块

- `template.ts`: 根据配置动态生成 HTML 内容，包含图表初始化脚本

## 配置项

在 VS Code 设置中搜索 `echartsDemo`：

| 配置项 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| `echartsDemo.chartTypes` | array | `["bar", "line", "pie"]` | 要显示的图表类型 |
| `echartsDemo.theme` | string | `"dark"` | 主题：`dark` 或 `light` |
| `echartsDemo.refreshInterval` | number | `0` | 自动刷新间隔（秒），0 表示不刷新 |

### 配置示例

```json
{
  "echartsDemo.chartTypes": ["bar", "pie"],
  "echartsDemo.theme": "light"
}
```

## 命令列表

| 命令 | 说明 |
|------|------|
| `Show ECharts Demo` | 打开图表展示面板 |
| `Show ECharts Demo Log` | 打开日志输出面板 |

## 开发指南

### 安装依赖

```bash
npm install
```

### 编译

```bash
npm run compile
```

### 监听模式编译

```bash
npm run watch
```

### 运行测试

```bash
npm test
```

### 调试

1. 在 VS Code 中打开项目
2. 按 `F5` 启动调试
3. 在新窗口中测试扩展功能

## 打包发布

```bash
# 安装打包工具
npm install -g @vscode/vsce

# 打包为 .vsix 文件
vsce package

# 发布到市场（需要 Personal Access Token）
vsce publish
```

## 扩展开发

### 添加新图表类型

1. 在 `chartOptions.ts` 中添加新的图表配置函数
2. 在 `template.ts` 的 `chartInfoMap` 中注册图表信息
3. 在 `config.ts` 的 `ChartType` 类型中添加新类型
4. 更新 `package.json` 中的配置枚举

### 自定义数据源

可以通过修改 `chartOptions.ts` 中的 `data` 字段，或扩展配置接口支持外部数据源。

## License

MIT
