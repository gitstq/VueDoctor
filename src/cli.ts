#!/usr/bin/env node

/**
 * VueDoctor CLI
 */

import { Command } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import * as path from 'path';
import { diagnose } from './core/scanner';
import { ScanResult, Diagnostic } from './types';

const program = new Command();

program
  .name('vuedoctor')
  .description('🔍 Vue 代码质量诊断工具')
  .version('1.0.0');

program
  .argument('[directory]', '要扫描的项目目录', '.')
  .option('--no-lint', '跳过代码检查')
  .option('--no-performance', '跳过性能检查')
  .option('-v, --verbose', '显示详细信息')
  .option('--score', '仅输出分数')
  .option('--config <path>', '配置文件路径')
  .action(async (directory: string, options) => {
    const projectPath = path.resolve(directory);
    
    if (options.score) {
      const result = await diagnose(projectPath);
      console.log(result.score);
      process.exit(result.score >= 75 ? 0 : 1);
    }
    
    const spinner = ora('正在扫描 Vue 项目...').start();
    
    try {
      const result = await diagnose(projectPath, {
        lint: options.lint,
        performance: options.performance,
        verbose: options.verbose,
      });
      
      spinner.stop();
      
      printResults(result, options.verbose);
      
      // 根据分数设置退出码
      process.exit(result.score >= 50 ? 0 : 1);
    } catch (error) {
      spinner.stop();
      console.error(chalk.red('扫描失败:'), error);
      process.exit(1);
    }
  });

function printResults(result: ScanResult, verbose: boolean) {
  console.log('\n');
  console.log(chalk.bold('🔍 VueDoctor 诊断报告'));
  console.log(chalk.gray('═'.repeat(60)));
  
  // 项目信息
  console.log('\n📦 项目信息');
  console.log(`   框架: ${chalk.cyan(result.project.framework)} ${result.project.version || ''}`);
  console.log(`   TypeScript: ${result.project.typescript ? chalk.green('✓') : chalk.red('✗')}`);
  console.log(`   路由: ${result.project.router ? chalk.green('✓') : chalk.red('✗')}`);
  console.log(`   状态管理: ${result.project.pinia ? 'Pinia' : result.project.vuex ? 'Vuex' : chalk.gray('无')}`);
  console.log(`   构建工具: ${result.project.vite ? 'Vite' : result.project.webpack ? 'Webpack' : chalk.gray('未知')}`);
  
  // 分数
  console.log('\n📊 代码质量评分');
  const scoreColor = result.score >= 90 ? chalk.green : 
                     result.score >= 75 ? chalk.yellow : 
                     result.score >= 50 ? chalk.hex('#FFA500') : chalk.red;
  console.log(`   ${scoreColor.bold(`${result.score}/100`)} ${chalk.gray(`(${result.label})`)}`);
  
  // 统计
  console.log('\n📈 问题统计');
  console.log(`   ${chalk.red('✗')} 错误: ${result.summary.error}`);
  console.log(`   ${chalk.yellow('⚠')} 警告: ${result.summary.warning}`);
  console.log(`   ${chalk.blue('ℹ')} 提示: ${result.summary.info}`);
  
  // 详细诊断
  if (result.diagnostics.length > 0) {
    console.log('\n🔎 诊断详情');
    console.log(chalk.gray('─'.repeat(60)));
    
    // 按严重程度分组
    const errors = result.diagnostics.filter(d => d.severity === 'error');
    const warnings = result.diagnostics.filter(d => d.severity === 'warning');
    const infos = result.diagnostics.filter(d => d.severity === 'info');
    
    if (errors.length > 0) {
      console.log(chalk.red.bold('\n  ✗ 错误'));
      errors.forEach(d => printDiagnostic(d, verbose));
    }
    
    if (warnings.length > 0) {
      console.log(chalk.yellow.bold('\n  ⚠ 警告'));
      warnings.forEach(d => printDiagnostic(d, verbose));
    }
    
    if (infos.length > 0) {
      console.log(chalk.blue.bold('\n  ℹ 提示'));
      infos.forEach(d => printDiagnostic(d, verbose));
    }
  } else {
    console.log(chalk.green('\n✨ 恭喜！未发现代码质量问题'));
  }
  
  console.log('\n' + chalk.gray('═'.repeat(60)));
  console.log(chalk.gray('使用 --verbose 查看更详细的信息'));
  console.log('');
}

function printDiagnostic(d: Diagnostic, verbose: boolean) {
  const severityIcon = d.severity === 'error' ? chalk.red('✗') : 
                       d.severity === 'warning' ? chalk.yellow('⚠') : chalk.blue('ℹ');
  
  console.log(`\n  ${severityIcon} ${chalk.bold(d.rule)}`);
  console.log(`     ${chalk.gray(d.filePath)}:${d.line}:${d.column}`);
  console.log(`     ${d.message}`);
  
  if (verbose) {
    console.log(`     ${chalk.gray('→')} ${d.help}`);
    console.log(`     ${chalk.gray('分类:')} ${d.category}`);
  }
}

program.parse();
