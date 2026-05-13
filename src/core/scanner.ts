/**
 * VueDoctor 核心扫描器
 */

import * as fs from 'fs';
import { Diagnostic, ScanResult, ProjectInfo, VueDoctorConfig } from '../types';
import { allRules } from '../rules';
import { detectProject, getVueFiles } from '../utils/project-detector';

export class VueDoctorScanner {
  private config: VueDoctorConfig;
  private ignoredRules: Set<string>;
  private ignoredFiles: string[];

  constructor(config: VueDoctorConfig = {}) {
    this.config = {
      lint: true,
      performance: true,
      verbose: false,
      ...config,
    };
    
    this.ignoredRules = new Set(config.ignore?.rules || []);
    this.ignoredFiles = config.ignore?.files || [];
  }

  async scan(projectPath: string): Promise<ScanResult> {
    const project = detectProject(projectPath);
    const files = getVueFiles(projectPath);
    
    const allDiagnostics: Diagnostic[] = [];
    
    for (const filePath of files) {
      // 检查文件是否被忽略
      if (this.isFileIgnored(filePath)) {
        continue;
      }
      
      try {
        const content = fs.readFileSync(filePath, 'utf-8');
        const fileDiagnostics = this.scanFile(filePath, content, project);
        allDiagnostics.push(...fileDiagnostics);
      } catch (error) {
        console.error(`读取文件失败: ${filePath}`, error);
      }
    }
    
    // 计算分数
    const score = this.calculateScore(allDiagnostics);
    const label = this.getScoreLabel(score);
    
    // 统计
    const summary = {
      error: allDiagnostics.filter(d => d.severity === 'error').length,
      warning: allDiagnostics.filter(d => d.severity === 'warning').length,
      info: allDiagnostics.filter(d => d.severity === 'info').length,
    };
    
    return {
      score,
      label,
      project,
      diagnostics: allDiagnostics,
      summary,
    };
  }

  private scanFile(filePath: string, content: string, project: ProjectInfo): Diagnostic[] {
    const diagnostics: Diagnostic[] = [];
    
    for (const rule of allRules) {
      // 检查规则是否被忽略
      if (this.ignoredRules.has(rule.name)) {
        continue;
      }
      
      // 检查配置是否禁用某类规则
      if (!this.config.performance && rule.category === 'performance') {
        continue;
      }
      
      try {
        const ruleDiagnostics = rule.check(filePath, content, project);
        diagnostics.push(...ruleDiagnostics);
      } catch (error) {
        console.error(`规则执行失败: ${rule.name}`, error);
      }
    }
    
    return diagnostics;
  }

  private isFileIgnored(filePath: string): boolean {
    return this.ignoredFiles.some(pattern => {
      // 简单的 glob 匹配
      const regex = new RegExp(pattern.replace(/\*\*/g, '.*').replace(/\*/g, '[^/]*'));
      return regex.test(filePath);
    });
  }

  private calculateScore(diagnostics: Diagnostic[]): number {
    if (diagnostics.length === 0) {
      return 100;
    }
    
    // 基于严重程度扣分
    const weights = {
      error: 10,
      warning: 3,
      info: 1,
    };
    
    let totalDeduction = 0;
    diagnostics.forEach(d => {
      totalDeduction += weights[d.severity];
    });
    
    // 分数计算
    const score = Math.max(0, 100 - totalDeduction);
    return Math.round(score);
  }

  private getScoreLabel(score: number): string {
    if (score >= 90) return '优秀';
    if (score >= 75) return '良好';
    if (score >= 50) return '一般';
    return '需改进';
  }
}

export async function diagnose(projectPath: string, config?: VueDoctorConfig): Promise<ScanResult> {
  const scanner = new VueDoctorScanner(config);
  return scanner.scan(projectPath);
}
