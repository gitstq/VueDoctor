/**
 * 项目检测工具 - 自动识别 Vue 项目配置
 */

import * as fs from 'fs';
import * as path from 'path';
import { ProjectInfo } from '../types';

export function detectProject(projectPath: string): ProjectInfo {
  const packageJsonPath = path.join(projectPath, 'package.json');
  
  if (!fs.existsSync(packageJsonPath)) {
    return {
      framework: 'unknown',
      typescript: false,
      pinia: false,
      vuex: false,
      router: false,
      vite: false,
      webpack: false,
    };
  }

  const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf-8'));
  const deps = { ...packageJson.dependencies, ...packageJson.devDependencies };

  // 检测 Vue 版本
  let framework: ProjectInfo['framework'] = 'unknown';
  let version: string | undefined;

  if (deps['vue']) {
    const vueVersion = deps['vue'];
    if (vueVersion.startsWith('3') || vueVersion.includes('^3') || vueVersion.includes('~3')) {
      framework = 'vue3';
      version = vueVersion;
    } else if (vueVersion.startsWith('2') || vueVersion.includes('^2') || vueVersion.includes('~2')) {
      framework = 'vue2';
      version = vueVersion;
    }
  }

  if (deps['nuxt']) {
    const nuxtVersion = deps['nuxt'];
    if (nuxtVersion.startsWith('3') || nuxtVersion.includes('^3')) {
      framework = 'nuxt3';
      version = nuxtVersion;
    } else {
      framework = 'nuxt2';
      version = nuxtVersion;
    }
  }

  // 检测其他技术栈
  const typescript = deps['typescript'] !== undefined || 
                     fs.existsSync(path.join(projectPath, 'tsconfig.json'));
  const pinia = deps['pinia'] !== undefined;
  const vuex = deps['vuex'] !== undefined;
  const router = deps['vue-router'] !== undefined;
  const vite = deps['vite'] !== undefined || 
               fs.existsSync(path.join(projectPath, 'vite.config.ts')) ||
               fs.existsSync(path.join(projectPath, 'vite.config.js'));
  const webpack = deps['webpack'] !== undefined ||
                  fs.existsSync(path.join(projectPath, 'webpack.config.js'));

  return {
    framework,
    version,
    typescript,
    pinia,
    vuex,
    router,
    vite,
    webpack,
  };
}

export function getVueFiles(projectPath: string): string[] {
  const glob = require('fast-glob');
  
  const patterns = [
    'src/**/*.vue',
    'src/**/*.ts',
    'src/**/*.js',
    'pages/**/*.vue',
    'components/**/*.vue',
    'layouts/**/*.vue',
  ];

  const files = glob.sync(patterns, {
    cwd: projectPath,
    absolute: true,
    ignore: ['**/node_modules/**', '**/dist/**', '**/.nuxt/**', '**/.output/**'],
  });

  return files;
}
