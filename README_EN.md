<div align="center">

# 🔍 VueDoctor

**Vue Code Quality Diagnostic Tool - Scan Vue projects with one click to discover performance bottlenecks, code smells, and best practice issues**

[![npm version](https://img.shields.io/npm/v/vuedoctor.svg)](https://www.npmjs.com/package/vuedoctor)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Vue 3](https://img.shields.io/badge/Vue-3.x-green.svg)](https://vuejs.org/)
[![Vue 2](https://img.shields.io/badge/Vue-2.x-green.svg)](https://v2.vuejs.org/)

[简体中文](README.md) | [繁體中文](README_TW.md)

</div>

---

## 🎉 Introduction

VueDoctor is a code quality diagnostic tool specifically designed for the Vue.js ecosystem. It automatically scans your Vue projects to detect performance bottlenecks, code smells, security vulnerabilities, and code patterns that don't follow best practices.

### Inspiration

This project is inspired by [react-doctor](https://github.com/millionco/react-doctor), but is completely independently developed and specifically optimized for the Vue ecosystem. We deeply analyzed the differences between Vue 2 and Vue 3 to design targeted detection rules.

### Key Differentiators

- 🎯 **Vue-Specific**: Deeply optimized for Vue 2/3 and Nuxt ecosystem
- 📊 **Smart Scoring**: 0-100 code health scoring system
- 🔧 **Vue 3 Migration Assistant**: Automatically detects migration issues from Vue 2 to Vue 3
- ⚡ **Performance First**: Parallel scanning for fast results
- 🛡️ **Security Detection**: Built-in XSS, injection, and other security vulnerability detection

---

## ✨ Core Features

### 📈 Performance Optimization Detection
- **Missing v-for key**: Detects list rendering without keys
- **v-if + v-for mixing**: Discovers performance anti-patterns
- **Deep watch warnings**: Detects excessive use of deep: true
- **Computed caching**: Suggests optimization for complex expressions
- **Route lazy loading**: Suggests code splitting optimization

### 🛡️ Security Vulnerability Scanning
- **XSS Risk**: Detects v-html usage
- **Code Injection**: Discovers eval() and dynamic code execution
- **Hardcoded Secrets**: Identifies sensitive information leaks
- **Secure Links**: Checks target="_blank" security attributes

### 📝 Best Practice Checks
- **Component Naming**: Multi-word naming convention checks
- **Props Definition**: Suggests object-style prop definitions
- **Emits Declaration**: Vue 3 explicit emits declaration
- **Script Setup**: Recommends Composition API syntax sugar

### 🚀 Vue 3 Migration Assistant
- **Filter Detection**: Vue 2 filters removed in Vue 3
- **Lifecycle Renaming**: destroyed → unmounted, etc.
- **Event Modifiers**: .native modifier detection
- **Global API Changes**: Vue.component → app.component

### 🔧 Maintainability Analysis
- **File Size**: Detects oversized component files
- **Method Length**: Discovers overly long functions
- **Code Duplication**: Identifies duplicate code blocks
- **Template Complexity**: Detects deeply nested templates

---

## 🚀 Quick Start

### Requirements

- Node.js >= 16.0.0
- Vue 2.x or Vue 3.x project

### Installation & Usage

```bash
# Run directly with npx (recommended)
npx vuedoctor@latest .

# Global installation
npm install -g vuedoctor
vuedoctor .

# View detailed output
npx vuedoctor@latest . --verbose

# View score only
npx vuedoctor@latest . --score
```

### Configuration Options

Create `vuedoctor.config.json` configuration file:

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

Or add configuration in `package.json`:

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

## 📖 Detailed Usage Guide

### CLI Command Options

```bash
Usage: vuedoctor [directory] [options]

Options:
  -V, --version        Output version number
  --no-lint           Skip code linting
  --no-performance    Skip performance checks
  -v, --verbose       Show detailed information
  --score             Output score only
  --config <path>     Specify configuration file path
  -h, --help          Show help information
```

### Typical Use Cases

#### 1. Daily Code Review
```bash
# Integrate in CI/CD with quality threshold
vuedoctor . --score || echo "Code quality below standard"
```

#### 2. Vue 3 Migration Assessment
```bash
# Scan Vue 2 project for migration suggestions
vuedoctor ./my-vue2-project --verbose
```

#### 3. Performance Optimization Analysis
```bash
# Focus on performance issues
vuedoctor . --verbose | grep "performance"
```

---

## 💡 Design Philosophy & Roadmap

### Technical Choices

- **TypeScript**: Provides type safety and better development experience
- **AST Parsing**: Uses @vue/compiler-sfc to parse Vue single-file components
- **Modular Rules**: Each rule is independent, easy to extend and maintain
- **Parallel Scanning**: Multi-file parallel processing for better performance

### Scoring Algorithm

```
Score = 100 - (Errors × 10 + Warnings × 3 + Info × 1)

90-100: Excellent 🟢
75-89:  Good 🟡
50-74:  Fair 🟠
0-49:   Needs Improvement 🔴
```

### Future Roadmap

- [ ] ESLint rules integration
- [ ] Custom rule plugin system
- [ ] HTML report generation
- [ ] IDE plugins (VS Code, WebStorm)
- [ ] GitHub Actions integration
- [ ] Team code standard configuration sharing

---

## 📦 Build & Deployment Guide

### Development Build

```bash
# Clone repository
git clone https://github.com/gitstq/VueDoctor.git
cd VueDoctor

# Install dependencies
npm install

# Compile TypeScript
npm run build

# Local testing
npm link
vuedoctor .
```

### Publish to NPM

```bash
# Login to NPM
npm login

# Publish
npm publish
```

---

## 🤝 Contributing Guidelines

We welcome community contributions! Please follow these conventions:

### Commit Convention

Use [Conventional Commits](https://www.conventionalcommits.org/):

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation update
- `refactor`: Code refactoring
- `test`: Test related
- `chore`: Build/tool related

### PR Process

1. Fork this repository
2. Create feature branch (`git checkout -b feat/amazing-feature`)
3. Commit changes (`git commit -m 'feat: add amazing feature'`)
4. Push branch (`git push origin feat/amazing-feature`)
5. Create Pull Request

---

## 📄 License

This project is open-sourced under the [MIT](LICENSE) License.

---

<div align="center">

**Made with ❤️ for Vue.js Community**

If this project helps you, please give us a ⭐️

</div>
