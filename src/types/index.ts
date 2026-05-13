/**
 * VueDoctor 类型定义
 */

export interface VueDoctorConfig {
  ignore?: {
    rules?: string[];
    files?: string[];
  };
  lint?: boolean;
  performance?: boolean;
  verbose?: boolean;
}

export interface ProjectInfo {
  framework: 'vue2' | 'vue3' | 'nuxt2' | 'nuxt3' | 'unknown';
  version?: string;
  typescript: boolean;
  pinia: boolean;
  vuex: boolean;
  router: boolean;
  vite: boolean;
  webpack: boolean;
}

export interface Diagnostic {
  filePath: string;
  rule: string;
  severity: 'error' | 'warning' | 'info';
  message: string;
  help: string;
  line: number;
  column: number;
  category: DiagnosticCategory;
}

export type DiagnosticCategory =
  | 'performance'
  | 'best-practice'
  | 'security'
  | 'correctness'
  | 'accessibility'
  | 'maintainability'
  | 'vue3-migration';

export interface ScanResult {
  score: number;
  label: string;
  project: ProjectInfo;
  diagnostics: Diagnostic[];
  summary: {
    error: number;
    warning: number;
    info: number;
  };
}

export interface Rule {
  name: string;
  category: DiagnosticCategory;
  severity: 'error' | 'warning' | 'info';
  check(filePath: string, content: string, project: ProjectInfo): Diagnostic[];
}
