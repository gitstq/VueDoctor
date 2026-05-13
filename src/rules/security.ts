/**
 * 安全规则
 */

import { Rule, Diagnostic, ProjectInfo } from '../types';

export const securityRules: Rule[] = [
  {
    name: 'security/v-html',
    category: 'security',
    severity: 'error',
    check(filePath, content, project) {
      const diagnostics: Diagnostic[] = [];
      const lines = content.split('\n');
      
      lines.forEach((line, index) => {
        // 检测 v-html 使用
        if (/v-html\s*=/.test(line)) {
          diagnostics.push({
            filePath,
            rule: 'security/v-html',
            severity: 'error',
            message: '检测到 v-html 指令，存在 XSS 风险',
            help: 'v-html 会渲染原始 HTML，可能导致 XSS 攻击。确保内容是可信的或已正确转义，考虑使用 {{ }} 插值替代。',
            line: index + 1,
            column: line.indexOf('v-html') + 1,
            category: 'security',
          });
        }
      });
      
      return diagnostics;
    },
  },
  
  {
    name: 'security/eval-usage',
    category: 'security',
    severity: 'error',
    check(filePath, content, project) {
      const diagnostics: Diagnostic[] = [];
      
      // 检测 eval 使用
      if (/\beval\s*\(/.test(content)) {
        const lines = content.split('\n');
        lines.forEach((line, index) => {
          if (/\beval\s*\(/.test(line) && !line.includes('//') && !line.includes('*')) {
            diagnostics.push({
              filePath,
              rule: 'security/eval-usage',
              severity: 'error',
              message: '检测到 eval() 函数使用',
              help: 'eval() 会执行任意代码，存在严重的安全风险。建议使用 JSON.parse() 解析 JSON，或使用其他安全的替代方案。',
              line: index + 1,
              column: line.indexOf('eval') + 1,
              category: 'security',
            });
          }
        });
      }
      
      return diagnostics;
    },
  },
  
  {
    name: 'security/innerHTML',
    category: 'security',
    severity: 'warning',
    check(filePath, content, project) {
      const diagnostics: Diagnostic[] = [];
      
      // 检测 innerHTML 使用
      if (/\.innerHTML\s*=/.test(content)) {
        const lines = content.split('\n');
        lines.forEach((line, index) => {
          if (/\.innerHTML\s*=/.test(line)) {
            diagnostics.push({
              filePath,
              rule: 'security/innerHTML',
              severity: 'warning',
              message: '检测到 innerHTML 赋值操作',
              help: '直接操作 innerHTML 可能导致 XSS。建议使用 textContent 插入纯文本，或使用 DOMPurify 等库清理 HTML。',
              line: index + 1,
              column: line.indexOf('innerHTML') + 1,
              category: 'security',
            });
          }
        });
      }
      
      return diagnostics;
    },
  },
  
  {
    name: 'security/hardcoded-secret',
    category: 'security',
    severity: 'error',
    check(filePath, content, project) {
      const diagnostics: Diagnostic[] = [];
      
      // 检测硬编码密钥
      const secretPatterns = [
        /api[_-]?key\s*[:=]\s*['"][a-zA-Z0-9]{16,}['"]/i,
        /secret\s*[:=]\s*['"][a-zA-Z0-9]{16,}['"]/i,
        /password\s*[:=]\s*['"][^'"]{6,}['"]/i,
        /token\s*[:=]\s*['"][a-zA-Z0-9\-_]{20,}['"]/i,
      ];
      
      const lines = content.split('\n');
      lines.forEach((line, index) => {
        secretPatterns.forEach(pattern => {
          if (pattern.test(line) && !line.includes('process.env') && !line.includes('import.meta.env')) {
            diagnostics.push({
              filePath,
              rule: 'security/hardcoded-secret',
              severity: 'error',
              message: '检测到可能的硬编码敏感信息',
              help: '不要在代码中硬编码 API 密钥、密码等敏感信息。使用环境变量 (process.env) 或配置管理系统。',
              line: index + 1,
              column: 1,
              category: 'security',
            });
          }
        });
      });
      
      return diagnostics;
    },
  },
  
  {
    name: 'security/target-blank',
    category: 'security',
    severity: 'warning',
    check(filePath, content, project) {
      const diagnostics: Diagnostic[] = [];
      const lines = content.split('\n');
      
      lines.forEach((line, index) => {
        // 检测 target="_blank" 但没有 rel="noopener"
        if (/target\s*=\s*["']_blank["']/.test(line) && !/rel\s*=\s*["'][^"]*noopener/.test(line)) {
          diagnostics.push({
            filePath,
            rule: 'security/target-blank',
            severity: 'warning',
            message: 'target="_blank" 链接缺少 rel="noopener"',
            help: '使用 target="_blank" 时添加 rel="noopener noreferrer"，防止新页面通过 window.opener 操纵原页面。',
            line: index + 1,
            column: line.indexOf('target') + 1,
            category: 'security',
          });
        }
      });
      
      return diagnostics;
    },
  },
  
  {
    name: 'security/dynamic-import',
    category: 'security',
    severity: 'warning',
    check(filePath, content, project) {
      const diagnostics: Diagnostic[] = [];
      
      // 检测动态导入使用变量
      if (/import\s*\(\s*[^'"]/.test(content)) {
        const lines = content.split('\n');
        lines.forEach((line, index) => {
          if (/import\s*\(\s*[^'"]/.test(line)) {
            diagnostics.push({
              filePath,
              rule: 'security/dynamic-import',
              severity: 'warning',
              message: '动态导入使用变量路径',
              help: '动态导入使用变量路径可能导致任意代码执行。确保路径是白名单内的，或来自可信来源。',
              line: index + 1,
              column: line.indexOf('import') + 1,
              category: 'security',
            });
          }
        });
      }
      
      return diagnostics;
    },
  },
];
