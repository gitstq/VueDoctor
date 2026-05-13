/**
 * Vue 3 迁移规则
 */

import { Rule, Diagnostic, ProjectInfo } from '../types';

export const vue3MigrationRules: Rule[] = [
  {
    name: 'vue3/filter-usage',
    category: 'vue3-migration',
    severity: 'error',
    check(filePath, content, project) {
      const diagnostics: Diagnostic[] = [];
      if (/\{\{\s*\w+\s*\|\s*\w+/.test(content)) {
        const lines = content.split('\n');
        lines.forEach((line, index) => {
          if (/\{\{\s*\w+\s*\|\s*\w+/.test(line)) {
            diagnostics.push({
              filePath,
              rule: 'vue3/filter-usage',
              severity: 'error',
              message: 'Vue 2 过滤器在 Vue 3 中已移除',
              help: 'Vue 3 不再支持过滤器。建议使用计算属性或方法替代。',
              line: index + 1,
              column: line.indexOf('{{') + 1,
              category: 'vue3-migration',
            });
          }
        });
      }
      return diagnostics;
    },
  },
  {
    name: 'vue3/event-native',
    category: 'vue3-migration',
    severity: 'error',
    check(filePath, content, project) {
      const diagnostics: Diagnostic[] = [];
      if (/\.native/.test(content)) {
        const lines = content.split('\n');
        lines.forEach((line, index) => {
          if (/\.native/.test(line)) {
            diagnostics.push({
              filePath,
              rule: 'vue3/event-native',
              severity: 'error',
              message: '.native 修饰符在 Vue 3 中已移除',
              help: 'Vue 3 中组件上未声明的事件会自动作为原生事件绑定。',
              line: index + 1,
              column: line.indexOf('.native') + 1,
              category: 'vue3-migration',
            });
          }
        });
      }
      return diagnostics;
    },
  },
  {
    name: 'vue3/destroyed-hook',
    category: 'vue3-migration',
    severity: 'error',
    check(filePath, content, project) {
      const diagnostics: Diagnostic[] = [];
      if (/destroyed\s*\(\)/.test(content) || /beforeDestroy\s*\(\)/.test(content)) {
        const lines = content.split('\n');
        lines.forEach((line, index) => {
          if (/destroyed\s*\(/.test(line)) {
            diagnostics.push({
              filePath,
              rule: 'vue3/destroyed-hook',
              severity: 'error',
              message: 'destroyed 已重命名为 unmounted',
              help: 'Vue 3 中 destroyed → unmounted, beforeDestroy → beforeUnmount',
              line: index + 1,
              column: line.indexOf('destroyed') + 1,
              category: 'vue3-migration',
            });
          }
          if (/beforeDestroy\s*\(/.test(line)) {
            diagnostics.push({
              filePath,
              rule: 'vue3/destroyed-hook',
              severity: 'error',
              message: 'beforeDestroy 已重命名为 beforeUnmount',
              help: 'Vue 3 中 destroyed → unmounted, beforeDestroy → beforeUnmount',
              line: index + 1,
              column: line.indexOf('beforeDestroy') + 1,
              category: 'vue3-migration',
            });
          }
        });
      }
      return diagnostics;
    },
  },
  {
    name: 'vue3/global-api',
    category: 'vue3-migration',
    severity: 'warning',
    check(filePath, content, project) {
      const diagnostics: Diagnostic[] = [];
      if (/Vue\.component\s*\(|Vue\.directive\s*\(|Vue\.filter\s*\(/.test(content)) {
        diagnostics.push({
          filePath,
          rule: 'vue3/global-api',
          severity: 'warning',
          message: 'Vue 2 全局 API 在 Vue 3 中已更改',
          help: 'Vue 3 使用 app.component()、app.directive()。Vue.filter() 已移除。',
          line: 1,
          column: 1,
          category: 'vue3-migration',
        });
      }
      return diagnostics;
    },
  },
  {
    name: 'vue3/slot-attribute',
    category: 'vue3-migration',
    severity: 'warning',
    check(filePath, content, project) {
      const diagnostics: Diagnostic[] = [];
      const lines = content.split('\n');
      lines.forEach((line, index) => {
        if (/\sslot\s*=\s*['"]/.test(line) && !/v-slot/.test(line)) {
          diagnostics.push({
            filePath,
            rule: 'vue3/slot-attribute',
            severity: 'warning',
            message: 'slot 属性在 Vue 3 中已废弃',
            help: 'Vue 3 中使用 v-slot 指令替代 slot 属性。',
            line: index + 1,
            column: line.indexOf('slot') + 1,
            category: 'vue3-migration',
          });
        }
      });
      return diagnostics;
    },
  },
  {
    name: 'vue3/set-delete',
    category: 'vue3-migration',
    severity: 'info',
    check(filePath, content, project) {
      const diagnostics: Diagnostic[] = [];
      if (/Vue\.set\s*\(|Vue\.delete\s*\(/.test(content)) {
        diagnostics.push({
          filePath,
          rule: 'vue3/set-delete',
          severity: 'info',
          message: 'Vue.set/delete 在 Vue 3 中不再需要',
          help: 'Vue 3 使用 Proxy 实现响应式，可以直接添加/删除属性。',
          line: 1,
          column: 1,
          category: 'vue3-migration',
        });
      }
      return diagnostics;
    },
  },
];
