<div align="center">

# 🔍 VueDoctor

**Vue 代码质量诊断工具 - 一键扫描 Vue 项目，发现性能瓶颈、代码异味和最佳实践问题**

[![npm version](https://img.shields.io/npm/v/vuedoctor.svg)](https://www.npmjs.com/package/vuedoctor)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Vue 3](https://img.shields.io/badge/Vue-3.x-green.svg)](https://vuejs.org/)
[![Vue 2](https://img.shields.io/badge/Vue-2.x-green.svg)](https://v2.vuejs.org/)

[English](README_EN.md) | [繁體中文](README_TW.md)

</div>

---

## 🎉 项目介绍

VueDoctor 是一款专为 Vue.js 生态设计的代码质量诊断工具。它能够自动扫描你的 Vue 项目，检测出性能瓶颈、代码异味、安全漏洞以及不符合最佳实践的代码模式。

### 灵感来源

本项目灵感来源于 [react-doctor](https://github.com/millionco/react-doctor)，但完全独立自研，专门针对 Vue 生态进行优化。我们深入分析了 Vue 2 和 Vue 3 的差异，设计了针对性的检测规则。

### 自研差异化亮点

- 🎯 **Vue 专属**: 针对 Vue 2/3 和 Nuxt 生态深度优化
- 📊 **智能评分**: 0-100 分代码健康评分系统
- 🔧 **Vue 3 迁移助手**: 自动检测 Vue 2 到 Vue 3 的迁移问题
- ⚡ **性能优先**: 并行扫描，快速出结果
- 🛡️ **安全检测**: 内置 XSS、注入等安全漏洞检测

---

## ✨ 核心特性

### 📈 性能优化检测
- **v-for 缺少 key**: 检测列表渲染缺少 key 的情况
- **v-if + v-for 混用**: 发现性能反模式
- **深度监听警告**: 检测 deep: true 的过度使用
- **计算属性缓存**: 提示复杂表达式优化
- **路由懒加载**: 建议代码分割优化

### 🛡️ 安全漏洞扫描
- **XSS 风险**: 检测 v-html 使用
- **代码注入**: 发现 eval() 和动态代码执行
- **硬编码密钥**: 识别敏感信息泄露
- **安全链接**: 检查 target="_blank" 安全属性

### 📝 最佳实践检查
- **组件命名规范**: 多单词命名检查
- **Props 定义**: 建议使用对象形式定义
- **Emits 声明**: Vue 3 emits 显式声明
- **Script Setup**: 推荐使用 Composition API 语法糖

### 🚀 Vue 3 迁移助手
- **过滤器检测**: Vue 2 过滤器在 Vue 3 中已移除
- **生命周期重命名**: destroyed → unmounted 等
- **事件修饰符**: .native 修饰符检测
- **全局 API 变更**: Vue.component → app.component

### 🔧 可维护性分析
- **文件大小**: 检测过大的组件文件
- **方法长度**: 发现过长的函数
- **代码重复**: 识别重复代码块
- **模板复杂度**: 检测过深的模板嵌套

---

## 🚀 快速开始

### 环境要求

- Node.js >= 16.0.0
- Vue 2.x 或 Vue 3.x 项目

### 安装使用

```bash
# 使用 npx 直接运行（推荐）
npx vuedoctor@latest .

# 全局安装
npm install -g vuedoctor
vuedoctor .

# 查看详细输出
npx vuedoctor@latest . --verbose

# 仅查看分数
npx vuedoctor@latest . --score
```

### 配置选项

创建 `vuedoctor.config.json` 配置文件：

```json
{
  "ignore": {
    "rules": ["perf/deep-watch", "best-practice/self-closing"],
    "files": ["src/generated/**", "**/*.test.ts"]
  },
  "lint": true,
  "performance": true,
  "verbose": false
}
```

或在 `package.json` 中添加配置：

```json
{
  "vueDoctor": {
    "ignore": {
      "rules": ["perf/v-for-key"]
    }
  }
}
```

---

## 📖 详细使用指南

### CLI 命令选项

```bash
Usage: vuedoctor [directory] [options]

Options:
  -V, --version        输出版本号
  --no-lint           跳过代码检查
  --no-performance    跳过性能检查
  -v, --verbose       显示详细信息
  --score             仅输出分数
  --config <path>     指定配置文件路径
  -h, --help          显示帮助信息
```

### 典型使用场景

#### 1. 日常代码审查
```bash
# 在 CI/CD 中集成，设置质量门槛
vuedoctor . --score || echo "代码质量不达标"
```

#### 2. Vue 3 迁移评估
```bash
# 扫描 Vue 2 项目，获取迁移建议
vuedoctor ./my-vue2-project --verbose
```

#### 3. 性能优化分析
```bash
# 专注性能问题
vuedoctor . --verbose | grep "性能"
```

---

## 💡 设计思路与迭代规划

### 技术选型

- **TypeScript**: 提供类型安全和更好的开发体验
- **AST 解析**: 使用 @vue/compiler-sfc 解析 Vue 单文件组件
- **模块化规则**: 每个规则独立，易于扩展和维护
- **并行扫描**: 多文件并行处理，提升性能

### 评分算法

```
分数 = 100 - (错误数 × 10 + 警告数 × 3 + 提示数 × 1)

90-100: 优秀 🟢
75-89:  良好 🟡
50-74:  一般 🟠
0-49:   需改进 🔴
```

### 后续迭代计划

- [ ] ESLint 规则集成
- [ ] 自定义规则插件系统
- [ ] HTML 报告生成
- [ ] IDE 插件（VS Code、WebStorm）
- [ ] GitHub Actions 集成
- [ ] 团队代码规范配置共享

---

## 📦 打包与部署指南

### 开发构建

```bash
# 克隆仓库
git clone https://github.com/gitstq/VueDoctor.git
cd VueDoctor

# 安装依赖
npm install

# 编译 TypeScript
npm run build

# 本地测试
npm link
vuedoctor .
```

### 发布到 NPM

```bash
# 登录 NPM
npm login

# 发布
npm publish
```

---

## 🤝 贡献指南

我们欢迎社区贡献！请遵循以下规范：

### 提交规范

使用 [Conventional Commits](https://www.conventionalcommits.org/)：

- `feat`: 新功能
- `fix`: 修复问题
- `docs`: 文档更新
- `refactor`: 代码重构
- `test`: 测试相关
- `chore`: 构建/工具相关

### PR 流程

1. Fork 本仓库
2. 创建功能分支 (`git checkout -b feat/amazing-feature`)
3. 提交更改 (`git commit -m 'feat: add amazing feature'`)
4. 推送分支 (`git push origin feat/amazing-feature`)
5. 创建 Pull Request

---

## 📄 开源协议

本项目采用 [MIT](LICENSE) 协议开源。

---

<div align="center">

**Made with ❤️ for Vue.js Community**

如果这个项目对你有帮助，请给我们一颗 ⭐️

</div>
