<div align="center">

# 🔍 VueDoctor

**Vue 程式碼品質診斷工具 - 一鍵掃描 Vue 專案，發現效能瓶頸、程式碼異味和最佳實踐問題**

[![npm version](https://img.shields.io/npm/v/vuedoctor.svg)](https://www.npmjs.com/package/vuedoctor)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Vue 3](https://img.shields.io/badge/Vue-3.x-green.svg)](https://vuejs.org/)
[![Vue 2](https://img.shields.io/badge/Vue-2.x-green.svg)](https://v2.vuejs.org/)

[簡體中文](README.md) | [English](README_EN.md)

</div>

---

## 🎉 專案介紹

VueDoctor 是一款專為 Vue.js 生態設計的程式碼品質診斷工具。它能夠自動掃描你的 Vue 專案，檢測出效能瓶頸、程式碼異味、安全漏洞以及不符合最佳實踐的程式碼模式。

### 靈感來源

本專案靈感來源於 [react-doctor](https://github.com/millionco/react-doctor)，但完全獨立自研，專門針對 Vue 生態進行優化。我們深入分析了 Vue 2 和 Vue 3 的差異，設計了針對性的檢測規則。

### 自研差異化亮點

- 🎯 **Vue 專屬**: 針對 Vue 2/3 和 Nuxt 生態深度優化
- 📊 **智慧評分**: 0-100 分程式碼健康評分系統
- 🔧 **Vue 3 遷移助手**: 自動檢測 Vue 2 到 Vue 3 的遷移問題
- ⚡ **效能優先**: 平行掃描，快速出結果
- 🛡️ **安全檢測**: 內建 XSS、注入等安全漏洞檢測

---

## ✨ 核心功能

### 📈 效能優化檢測
- **v-for 缺少 key**: 檢測列表渲染缺少 key 的情況
- **v-if + v-for 混用**: 發現效能反模式
- **深度監聽警告**: 檢測 deep: true 的過度使用
- **計算屬性緩存**: 提示複雜表達式優化
- **路由懶加載**: 建議程式碼分割優化

### 🛡️ 安全漏洞掃描
- **XSS 風險**: 檢測 v-html 使用
- **程式碼注入**: 發現 eval() 和動態程式碼執行
- **硬編碼密鑰**: 識別敏感資訊洩露
- **安全連結**: 檢查 target="_blank" 安全屬性

### 📝 最佳實踐檢查
- **元件命名規範**: 多單詞命名檢查
- **Props 定義**: 建議使用物件形式定義
- **Emits 宣告**: Vue 3 emits 顯式宣告
- **Script Setup**: 推薦使用 Composition API 語法糖

### 🚀 Vue 3 遷移助手
- **過濾器檢測**: Vue 2 過濾器在 Vue 3 中已移除
- **生命週期重命名**: destroyed → unmounted 等
- **事件修飾符**: .native 修飾符檢測
- **全域 API 變更**: Vue.component → app.component

### 🔧 可維護性分析
- **檔案大小**: 檢測過大的元件檔案
- **方法長度**: 發現過長的函式
- **程式碼重複**: 識別重複程式碼區塊
- **模板複雜度**: 檢測過深的模板嵌套

---

## 🚀 快速開始

### 環境要求

- Node.js >= 16.0.0
- Vue 2.x 或 Vue 3.x 專案

### 安裝使用

```bash
# 使用 npx 直接運行（推薦）
npx vuedoctor@latest .

# 全域安裝
npm install -g vuedoctor
vuedoctor .

# 查看詳細輸出
npx vuedoctor@latest . --verbose

# 僅查看分數
npx vuedoctor@latest . --score
```

### 配置選項

創建 `vuedoctor.config.json` 設定檔：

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

或在 `package.json` 中添加設定：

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

## 📖 詳細使用指南

### CLI 命令選項

```bash
Usage: vuedoctor [directory] [options]

Options:
  -V, --version        輸出版本號
  --no-lint           跳過程式碼檢查
  --no-performance    跳過效能檢查
  -v, --verbose       顯示詳細資訊
  --score             僅輸出分數
  --config <path>     指定設定檔路徑
  -h, --help          顯示幫助資訊
```

### 典型使用場景

#### 1. 日常程式碼審查
```bash
# 在 CI/CD 中整合，設置品質門檻
vuedoctor . --score || echo "程式碼品質未達標"
```

#### 2. Vue 3 遷移評估
```bash
# 掃描 Vue 2 專案，獲取遷移建議
vuedoctor ./my-vue2-project --verbose
```

#### 3. 效能優化分析
```bash
# 專注效能問題
vuedoctor . --verbose | grep "效能"
```

---

## 💡 設計思路與迭代規劃

### 技術選型

- **TypeScript**: 提供類型安全和更好的開發體驗
- **AST 解析**: 使用 @vue/compiler-sfc 解析 Vue 單檔案元件
- **模組化規則**: 每個規則獨立，易於擴展和維護
- **平行掃描**: 多檔案平行處理，提升效能

### 評分演算法

```
分數 = 100 - (錯誤數 × 10 + 警告數 × 3 + 提示數 × 1)

90-100: 優秀 🟢
75-89:  良好 🟡
50-74:  一般 🟠
0-49:   需改進 🔴
```

### 後續迭代計畫

- [ ] ESLint 規則整合
- [ ] 自訂規則插件系統
- [ ] HTML 報告生成
- [ ] IDE 插件（VS Code、WebStorm）
- [ ] GitHub Actions 整合
- [ ] 團隊程式碼規範設定共享

---

## 📦 打包與部署指南

### 開發構建

```bash
# 克隆倉庫
git clone https://github.com/gitstq/VueDoctor.git
cd VueDoctor

# 安裝依賴
npm install

# 編譯 TypeScript
npm run build

# 本地測試
npm link
vuedoctor .
```

### 發布到 NPM

```bash
# 登入 NPM
npm login

# 發布
npm publish
```

---

## 🤝 貢獻指南

我們歡迎社群貢獻！請遵循以下規範：

### 提交規範

使用 [Conventional Commits](https://www.conventionalcommits.org/)：

- `feat`: 新功能
- `fix`: 修復問題
- `docs`: 文件更新
- `refactor`: 程式碼重構
- `test`: 測試相關
- `chore`: 建構/工具相關

### PR 流程

1. Fork 本倉庫
2. 創建功能分支 (`git checkout -b feat/amazing-feature`)
3. 提交更改 (`git commit -m 'feat: add amazing feature'`)
4. 推送分支 (`git push origin feat/amazing-feature`)
5. 創建 Pull Request

---

## 📄 開源協議

本專案採用 [MIT](LICENSE) 協議開源。

---

<div align="center">

**Made with ❤️ for Vue.js Community**

如果這個專案對你有幫助，請給我們一顆 ⭐️

</div>
