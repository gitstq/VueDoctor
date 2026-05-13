/**
 * 最佳实践规则
 */

import { Rule, Diagnostic, ProjectInfo } from '../types';

export const bestPracticeRules: Rule[] = [
  {
    name: 'best-practice/component-name',
    category: 'best-practice',
    severity: 'warning',
    check(filePath, content, project) {
      const diagnostics: Diagnostic[] = [];
      const fileName = filePath.split('/').pop()?.replace('.vue', '') || '';
      
      // 检测文件名是否多单词
      if (fileName && !fileName.includes('-') && /^[A-Z]/.test(fileName)) {
        diagnostics.push({
          filePath,
          rule: 'best-practice/component-name',
          severity: 'warning',
          message: `组件名 "${fileName}" 建议使用多单词命名`,
          help: 'Vue 风格指南建议组件名使用多单词（如 MyComponent、user-list），避免与 HTML 元素冲突。',
          line: 1,
          column: 1,
          category: 'best-practice',
        });
      }
      
      return diagnostics;
    },
  },
  
  {
    name: 'best-practice/props-definition',
    category: 'best-practice',
    severity: 'warning',
    check(filePath, content, project) {
      const diagnostics: Diagnostic[] = [];
      
      // 检测 props 是否使用详细定义
      if (/props:\s*\[/.test(content)) {
        const lines = content.split('\n');
        lines.forEach((line, index) => {
          if (/props:\s*\[/.test(line)) {
            diagnostics.push({
              filePath,
              rule: 'best-practice/props-definition',
              severity: 'warning',
              message: '建议使用对象形式定义 props',
              help: '使用对象形式定义 props 可以指定类型、默认值、验证器等，提高组件的可维护性和类型安全。',
              line: index + 1,
              column: line.indexOf('props') + 1,
              category: 'best-practice',
            });
          }
        });
      }
      
      return diagnostics;
    },
  },
  
  {
    name: 'best-practice/emits-definition',
    category: 'best-practice',
    severity: 'info',
    check(filePath, content, project) {
      const diagnostics: Diagnostic[] = [];
      
      // Vue 3 项目检测 emits 定义
      if ((project.framework === 'vue3' || project.framework === 'nuxt3') && 
          /\$emit\s*\(/.test(content) && 
          !/emits:\s*\[/.test(content) && 
          !/defineEmits/.test(content)) {
        diagnostics.push({
          filePath,
          rule: 'best-practice/emits-definition',
          severity: 'info',
          message: '建议显式定义组件 emits',
          help: 'Vue 3 推荐显式声明组件会触发的事件，使用 emits 选项或 defineEmits 宏，提高代码可读性和类型推断。',
          line: 1,
          column: 1,
          category: 'best-practice',
        });
      }
      
      return diagnostics;
    },
  },
  
  {
    name: 'best-practice/template-ref',
    category: 'best-practice',
    severity: 'warning',
    check(filePath, content, project) {
      const diagnostics: Diagnostic[] = [];
      
      // Vue 2 项目检测 ref 使用
      if (project.framework === 'vue2' && /this\.\$refs\.\w+/.test(content)) {
        const lines = content.split('\n');
        lines.forEach((line, index) => {
          if (/this\.\$refs\.\w+/.test(line)) {
            diagnostics.push({
              filePath,
              rule: 'best-practice/template-ref',
              severity: 'warning',
              message: '模板引用建议使用 ref 属性配合',
              help: 'Vue 2 中使用 $refs 时要注意组件可能未挂载。建议在 $nextTick 中访问，或使用计算属性包装。',
              line: index + 1,
              column: line.indexOf('$refs') + 1,
              category: 'best-practice',
            });
          }
        });
      }
      
      return diagnostics;
    },
  },
  
  {
    name: 'best-practice/computed-side-effect',
    category: 'best-practice',
    severity: 'error',
    check(filePath, content, project) {
      const diagnostics: Diagnostic[] = [];
      
      // 检测计算属性中的副作用
      const computedPattern = /computed:\s*\{[\s\S]*?\w+\s*\(\)\s*\{[\s\S]*?(this\.\$router|this\.\$store|axios|fetch)[\s\S]*?\}/;
      if (computedPattern.test(content)) {
        diagnostics.push({
          filePath,
          rule: 'best-practice/computed-side-effect',
          severity: 'error',
          message: '计算属性中不应包含副作用',
          help: '计算属性应该只进行纯计算，不应修改状态、发起请求或操作 DOM。副作用请使用 watch 或方法。',
          line: 1,
          column: 1,
          category: 'best-practice',
        });
      }
      
      return diagnostics;
    },
  },
  
  {
    name: 'best-practice/v-bind-sync',
    category: 'best-practice',
    severity: 'info',
    check(filePath, content, project) {
      const diagnostics: Diagnostic[] = [];
      
      // Vue 2 检测 .sync 修饰符
      if (project.framework === 'vue2' && /\.sync\s*="/.test(content)) {
        const lines = content.split('\n');
        lines.forEach((line, index) => {
          if (/\.sync\s*="/.test(line)) {
            diagnostics.push({
              filePath,
              rule: 'best-practice/v-bind-sync',
              severity: 'info',
              message: 'Vue 2 的 .sync 修饰符在 Vue 3 中已更改',
              help: 'Vue 3 中使用 v-model:propName 替代 .sync。如果计划升级，建议提前调整代码风格。',
              line: index + 1,
              column: line.indexOf('.sync') + 1,
              category: 'best-practice',
            });
          }
        });
      }
      
      return diagnostics;
    },
  },
  
  {
    name: 'best-practice/self-closing',
    category: 'best-practice',
    severity: 'info',
    check(filePath, content, project) {
      const diagnostics: Diagnostic[] = [];
      
      // 检测无内容组件未自闭合
      const lines = content.split('\n');
      lines.forEach((line, index) => {
        // 匹配 <Component></Component> 但内容为空的情况
        const match = line.match(/<(\w+)[^>]*><\/\1>/);
        if (match && !match[0].includes(' ')) {
          diagnostics.push({
            filePath,
            rule: 'best-practice/self-closing',
            severity: 'info',
            message: `组件 ${match[1]} 可以自闭合`,
            help: '没有插槽内容的组件建议使用自闭合标签 <Component />，使模板更简洁。',
            line: index + 1,
            column: line.indexOf('<') + 1,
            category: 'best-practice',
          });
        }
      });
      
      return diagnostics;
    },
  },
  
  {
    name: 'best-practice/script-setup',
    category: 'best-practice',
    severity: 'info',
    check(filePath, content, project) {
      const diagnostics: Diagnostic[] = [];
      
      // Vue 3 项目检测是否使用 script setup
      if ((project.framework === 'vue3' || project.framework === 'nuxt3') && 
          /<script\s+lang="ts"\s*>/.test(content) &&
          !/<script\s+setup/.test(content)) {
        diagnostics.push({
          filePath,
          rule: 'best-practice/script-setup',
          severity: 'info',
          message: 'Vue 3 项目建议使用 <script setup> 语法',
          help: '<script setup> 是 Vue 3 的编译时语法糖，代码更简洁，类型推断更好，运行时性能更优。',
          line: 1,
          column: 1,
          category: 'best-practice',
        });
      }
      
      return diagnostics;
    },
  },
];
