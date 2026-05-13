/**
 * 可维护性规则
 */

import { Rule, Diagnostic, ProjectInfo } from '../types';

export const maintainabilityRules: Rule[] = [
  {
    name: 'maintainability/large-file',
    category: 'maintainability',
    severity: 'warning',
    check(filePath, content, project) {
      const diagnostics: Diagnostic[] = [];
      const lines = content.split('\n');
      
      // 检测文件行数过多
      if (lines.length > 400) {
        diagnostics.push({
          filePath,
          rule: 'maintainability/large-file',
          severity: 'warning',
          message: `文件行数过多 (${lines.length} 行)`,
          help: '建议将大型组件拆分为多个小组件，每个组件保持单一职责。超过 400 行的组件难以维护。',
          line: 1,
          column: 1,
          category: 'maintainability',
        });
      }
      
      return diagnostics;
    },
  },
  
  {
    name: 'maintainability/long-method',
    category: 'maintainability',
    severity: 'warning',
    check(filePath, content, project) {
      const diagnostics: Diagnostic[] = [];
      
      // 简单检测长方法（通过连续的函数体行数）
      const lines = content.split('\n');
      let methodStart = -1;
      let braceCount = 0;
      
      lines.forEach((line, index) => {
        if (/\w+\s*\([^)]*\)\s*\{/.test(line) && methodStart === -1) {
          methodStart = index;
          braceCount = 1;
        } else if (methodStart !== -1) {
          braceCount += (line.match(/\{/g) || []).length;
          braceCount -= (line.match(/\}/g) || []).length;
          
          if (braceCount === 0) {
            const methodLength = index - methodStart;
            if (methodLength > 50) {
              diagnostics.push({
                filePath,
                rule: 'maintainability/long-method',
                severity: 'warning',
                message: `方法过长 (${methodLength} 行)`,
                help: '建议将长方法拆分为多个小方法，每个方法只做一件事。超过 50 行的方法难以理解和测试。',
                line: methodStart + 1,
                column: 1,
                category: 'maintainability',
              });
            }
            methodStart = -1;
          }
        }
      });
      
      return diagnostics;
    },
  },
  
  {
    name: 'maintainability/duplicate-code',
    category: 'maintainability',
    severity: 'info',
    check(filePath, content, project) {
      const diagnostics: Diagnostic[] = [];
      
      // 简单检测重复代码块（连续3行以上相同）
      const lines = content.split('\n');
      const codeBlocks: Map<string, number[]> = new Map();
      
      for (let i = 0; i < lines.length - 2; i++) {
        const block = lines.slice(i, i + 3).join('\n').trim();
        if (block.length > 30 && !block.startsWith('//') && !block.startsWith('*')) {
          if (codeBlocks.has(block)) {
            const existing = codeBlocks.get(block)!;
            if (existing[existing.length - 1] !== i) {
              existing.push(i);
            }
          } else {
            codeBlocks.set(block, [i]);
          }
        }
      }
      
      codeBlocks.forEach((indices, block) => {
        if (indices.length > 1) {
          diagnostics.push({
            filePath,
            rule: 'maintainability/duplicate-code',
            severity: 'info',
            message: `检测到重复代码块 (${indices.length} 处)`,
            help: '重复的代码应该提取为可复用的函数或组件，遵循 DRY 原则。',
            line: indices[0] + 1,
            column: 1,
            category: 'maintainability',
          });
        }
      });
      
      return diagnostics;
    },
  },
  
  {
    name: 'maintainability/complex-template',
    category: 'maintainability',
    severity: 'warning',
    check(filePath, content, project) {
      const diagnostics: Diagnostic[] = [];
      
      // 检测模板复杂度
      const templateMatch = content.match(/<template>([\s\S]*?)<\/template>/);
      if (templateMatch) {
        const template = templateMatch[1];
        const nestedDepth = (template.match(/<\w+/g) || []).length;
        
        if (nestedDepth > 20) {
          diagnostics.push({
            filePath,
            rule: 'maintainability/complex-template',
            severity: 'warning',
            message: '模板嵌套层级过深',
            help: '模板嵌套过深会降低可读性。建议提取子组件，保持模板扁平化。',
            line: 1,
            column: 1,
            category: 'maintainability',
          });
        }
      }
      
      return diagnostics;
    },
  },
  
  {
    name: 'maintainability/missing-comment',
    category: 'maintainability',
    severity: 'info',
    check(filePath, content, project) {
      const diagnostics: Diagnostic[] = [];
      
      // 检测复杂逻辑缺少注释
      const complexPatterns = [
        /if\s*\([^)]+\)\s*\{[\s\S]{50,200}\}/,
        /for\s*\([^)]+\)\s*\{[\s\S]{50,200}\}/,
        /while\s*\([^)]+\)\s*\{[\s\S]{50,200}\}/,
      ];
      
      const lines = content.split('\n');
      lines.forEach((line, index) => {
        complexPatterns.forEach(pattern => {
          if (pattern.test(line)) {
            // 检查前一行是否有注释
            const prevLine = index > 0 ? lines[index - 1] : '';
            if (!prevLine.includes('//') && !prevLine.includes('/*')) {
              diagnostics.push({
                filePath,
                rule: 'maintainability/missing-comment',
                severity: 'info',
                message: '复杂逻辑建议添加注释',
                help: '为复杂业务逻辑添加注释，说明代码的意图和原因，提高可维护性。',
                line: index + 1,
                column: 1,
                category: 'maintainability',
              });
            }
          }
        });
      });
      
      return diagnostics;
    },
  },
];
