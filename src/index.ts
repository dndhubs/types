// packages/fluxr-types/src/index.ts
// Main exports for all types - NO DEPENDENCIES
import type {ErrorProps} from './error.js';

export * from './color.js'; 
export * from './cache.js'; 
export * from './scripts.js';
export * from './error.js';
export * from './audit.js';
export * from './ast.js';
export * from './schema.js';
export * from './base.js';

export type Result<T, E = ErrorProps> = 
  | { readonly success: true; readonly data: T }
  | { readonly success: false; readonly error: E };

export type AsyncResult<T, E = ErrorProps> = Promise<Result<T, E>>;

/**
 * Validation result
 */
export interface ValidationResult {
  valid: boolean;
  errors?: ErrorProps[];
  warnings?: ValidationWarning[];
}

export interface ValidationWarning {
  path: string;
  message: string;
  suggestion?: string;
}