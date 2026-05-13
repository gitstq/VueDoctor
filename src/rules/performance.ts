/**
 * 性能优化规则
 */

import { Rule, Diagnostic, ProjectInfo } from '../types';

export const performanceRules: Rule[] = [
  {
    name: 'perf/v-for-key',
    category: 'performance',
    severity: 'error',
    check(filePath, content, project) {
      const diagnostics: Diagnostic[] = [];
      const lines = content.split('\n');
      
      lines.forEach((line, index) => {
        // 检测 v-for 缺少 :key
        if (/v-for\s*=/.test(line) && !/:key\s*=/.test(line)) {
          diagnostics.push({
            filePath,
            rule: 'perf/v-for-key',
            severity: 'error',
            message: 'v-for 指令缺少 :key 绑定',
            help: '为 v-for 列表添加唯一的 :key 属性，帮助 Vue 高效更新虚拟 DOM。建议使用唯一标识符如 item.id。',
            line: index + 1,
            column: line.indexOf('v-for') + 1,
            category: 'performance',
          });
        }
      });
      
      return diagnostics;
    },
  },
  
  {
    name: 'perf/large-v-if',
    category: 'performance',
    severity: 'warning',
    check(filePath, content, project) {
      const diagnostics: Diagnostic[] = [];
      const lines = content.split('\n');
      
      lines.forEach((line, index) => {
        // 检测 v-if 和 v-for 同时使用
        if (/v-if\s*=/.test(line) && /v-for\s*=/.test(line)) {
          diagnostics.push({
            filePath,
            rule: 'perf/large-v-if',
            severity: 'warning',
            message: '避免在同一元素上同时使用 v-if 和 v-for',
            help: 'v-for 优先级高于 v-if，会导致每次渲染都遍历整个列表。建议使用计算属性过滤数据，或将 v-if 移到外层容器。',
            line: index + 1,
            column: line.indexOf('v-if') + 1,
            category: 'performance',
          });
        }
      });
      
      return diagnostics;
    },
  },
  
  {
    name: 'perf/deep-watch',
    category: 'performance',
    severity: 'warning',
    check(filePath, content, project) {
      const diagnostics: Diagnostic[] = [];
      
      // 检测 deep: true 的 watch
      if (/deep:\s*true/.test(content)) {
        const lines = content.split('\n');
        lines.forEach((line, index) => {
          if (/deep:\s*true/.test(line)) {
            diagnostics.push({
              filePath,
              rule: 'perf/deep-watch',
              severity: 'warning',
              message: '检测到深度监听 (deep: true)',
              help: '深度监听会递归遍历对象的所有属性，性能开销较大。建议只监听特定属性，或使用计算属性替代。',
              line: index + 1,
              column: line.indexOf('deep') + 1,
              category: 'performance',
            });
          }
        });
      }
      
      return diagnostics;
    },
  },
  
  {
    name: 'perf/computed-caching',
    category: 'performance',
    severity: 'info',
    check(filePath, content, project) {
      const diagnostics: Diagnostic[] = [];
      
      // 检测复杂表达式在模板中
      const complexPatterns = [
        /\{\{\s*.*\.(filter|map|reduce)\s*\(/,
        /\{\{\s*.*\?\?.*:.*\?\?.*:/,
      ];
      
      const lines = content.split('\n');
      lines.forEach((line, index) => {
        complexPatterns.forEach(pattern => {
          if (pattern.test(line)) {
            diagnostics.push({
              filePath,
              rule: 'perf/computed-caching',
              severity: 'info',
              message: '模板中存在复杂表达式',
              help: '模板中的复杂表达式会在每次渲染时重新计算。建议使用 computed 属性缓存计算结果，提升渲染性能。',
              line: index + 1,
              column: line.indexOf('{{') + 1,
              category: 'performance',
            });
          }
        });
      });
      
      return diagnostics;
    },
  },
  
  {
    name: 'perf/lazy-loading',
    category: 'performance',
    severity: 'info',
    check(filePath, content, project) {
      const diagnostics: Diagnostic[] = [];
      
      // 检测路由导入方式
      if (filePath.includes('router') && /import\s+\w+\s+from\s+['"]/.test(content)) {
        const lines = content.split('\n');
        lines.forEach((line, index) => {
          if (/import\s+\w+\s+from\s+['"]\.\.?\//.test(line) && !/component:\s*\(\)/.test(content)) {
            diagnostics.push({
              filePath,
              rule: 'perf/lazy-loading',
              severity: 'info',
              message: '路由组件可以使用懒加载优化',
              help: '使用 () => import(\'./Component.vue\') 方式实现路由懒加载，减少首屏加载时间。',
              line: index + 1,
              column: 1,
              category: 'performance',
            });
          }
        });
      }
      
      return diagnostics;
    },
  },
  
  {
    name: 'perf/v-memo',
    category: 'performance',
    severity: 'info',
    check(filePath, content, project) {
      const diagnostics: Diagnostic[] = [];
      
      // Vue 3 项目检测 v-memo 使用机会
      if (project.framework === 'vue3' || project.framework === 'nuxt3') {
        const largeListPattern = /v-for.*:key.*\n.*(v-if|v-show)/;
        if (largeListPattern.test(content)) {
          diagnostics.push({
            filePath,
            rule: 'perf/v-memo',
            severity: 'info',
            message: '大型列表渲染可考虑使用 v-memo',
            help: 'Vue 3.2+ 提供 v-memo 指令，可缓存子树渲染结果。对于大型静态列表，可显著提升更新性能。',
            line: 1,
            column: 1,
            category: 'performance',
          });
        }
      }
      
      return diagnostics;
    },
  },
];
