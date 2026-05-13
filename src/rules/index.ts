/**
 * VueDoctor 规则集合
 */

import { Rule } from '../types';
import { performanceRules } from './performance';
import { bestPracticeRules } from './best-practice';
import { securityRules } from './security';
import { vue3MigrationRules } from './vue3-migration';
import { maintainabilityRules } from './maintainability';

export const allRules: Rule[] = [
  ...performanceRules,
  ...bestPracticeRules,
  ...securityRules,
  ...vue3MigrationRules,
  ...maintainabilityRules,
];

export * from './performance';
export * from './best-practice';
export * from './security';
export * from './vue3-migration';
export * from './maintainability';
