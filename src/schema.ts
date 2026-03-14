// packages/@dndhub/schema/src/types/index.ts
import type {
  JSONSchemaDraftTaxonomy,
  // JSONSchemaFormatTaxonomy does NOT exist → we use string (standard JSON Schema)
} from '@dndhub/taxonomy';
import type { ErrorProps } from './error.js';

/**
 * BaseSchema — Phantom carrier for InferType (never instantiated at runtime).
 */
export interface BaseSchema<T = any> {
  _type?: T;
}

export type MetaResult<T = unknown> =
  | { success: true; value: T; warnings?: ValidationIssue[] }
  | { success: false; errors: ValidationIssue[]; warnings?: ValidationIssue[] };

export type Brand<T, B extends string | symbol> = T & { [K in B]: true };

export interface ValidationContext {
  path: (string | number)[];
  issues: ValidationIssue[];
  parent?: unknown;
  root?: unknown;
  abortEarly?: boolean;
  async?: boolean;
  timeout?: number;

  addIssue(issue: Omit<ValidationIssue, 'path'>): void;
  isAsync(): boolean;
}

export interface JSONSchema extends BaseSchema {
  // Removed duplicate index signature
  [k: string]: unknown;

  // meta
  $schema?: JSONSchemaDraftTaxonomy;
  $id?: string;
  $ref?: string;
  $defs?: Record<string, _JSONSchema>;

  // types
  type?: 'string' | 'number' | 'integer' | 'boolean' | 'null' | 'array' | 'object';

  // object/array
  properties?: Record<string, _JSONSchema>;
  patternProperties?: Record<string, _JSONSchema>;
  additionalProperties?: _JSONSchema;
  required?: string[];

  items?: _JSONSchema | _JSONSchema[];
  prefixItems?: _JSONSchema[];
  additionalItems?: _JSONSchema;

  // combinators
  allOf?: JSONSchema[];
  anyOf?: JSONSchema[];
  oneOf?: JSONSchema[];
  not?: _JSONSchema;

  // numeric
  multipleOf?: number;
  maximum?: number;
  exclusiveMaximum?: number | boolean;
  minimum?: number;
  exclusiveMinimum?: number | boolean;

  // string
  maxLength?: number;
  minLength?: number;
  pattern?: string;

  // array
  maxItems?: number;
  minItems?: number;
  uniqueItems?: boolean;

  // general
  enum?: Array<string | number | boolean | null>;
  const?: unknown;

  // metadata
  title?: string;
  description?: string;
  default?: unknown;
  deprecated?: boolean;
  readOnly?: boolean;
  writeOnly?: boolean;
  examples?: unknown[];

  // format — changed to string (standard JSON Schema)
  format?: string;

  contentMediaType?: string;
  contentEncoding?: string;
  contentSchema?: JSONSchema;

  // OpenAPI helpers
  nullable?: boolean;
  discriminator?: { propertyName: string; mapping?: Record<string, string> };

  // vendor extensions
  [k: `x-${string}`]: unknown;

  _prefault?: unknown;
}

export type _JSONSchema = boolean | JSONSchema;

// Specific schemas — extend ONLY JSONSchema (no duplicate BaseSchema<T>)
export interface ObjectSchema<T = object> extends JSONSchema {
  type: 'object';
}
export interface ArraySchema<T = any[]> extends JSONSchema {
  type: 'array';
}
export interface StringSchema extends JSONSchema {
  type: 'string';
}
export interface NumberSchema extends JSONSchema {
  type: 'number';
}
export interface IntegerSchema extends JSONSchema {
  type: 'integer';
}
export interface BooleanSchema extends JSONSchema {
  type: 'boolean';
}
export interface NullSchema extends JSONSchema {
  type: 'null';
}

export type ISchema =
  | ObjectSchema<any>
  | ArraySchema<any>
  | StringSchema
  | NumberSchema
  | IntegerSchema
  | BooleanSchema
  | NullSchema;

export type SchemaKind =
  | 'string' | 'number' | 'boolean' | 'bigint' | 'symbol'
  | 'null' | 'undefined' | 'unknown' | 'any' | 'never' | 'void'
  | 'object' | 'array' | 'tuple' | 'record' | 'map' | 'set'
  | 'union' | 'intersection' | 'literal' | 'enum' | 'lazy'
  | 'optional' | 'nullable' | 'default' | 'transform' | 'refine'
  | 'brand' | 'custom' | 'promise' | 'function' | 'date' | 'file';

export interface ValidationIssue {
  code: string;
  path: (string | number)[];
  message: string;
  severity: 'error' | 'warning' | 'info';
  expected?: unknown;
  received?: unknown;
  meta?: Record<string, unknown>;
}

export interface SchemaDefinition {
  kind: SchemaKind;
  description?: string;
  metadata?: Record<string, unknown>;
  checks?: Check[];
  transform?: (value: unknown, ctx: ValidationContext) => unknown | Promise<unknown>;
  default?: unknown | (() => unknown);

  properties?: Record<string, ISchema>;
  items?: ISchema | ISchema[];
  element?: ISchema;
  key?: ISchema;
  value?: ISchema;
  options?: ISchema[];
  schemas?: ISchema[];
  literal?: unknown;
  values?: readonly unknown[];
  inner?: ISchema;
  getter?: () => ISchema;
}

export interface Check {
  kind: string;
  message?: string;
  test: (value: unknown, ctx: ValidationContext) => boolean | Promise<boolean>;
  fatal?: boolean;
}

/**
 * Corrected InferType using phantom _type carrier (no generic on ISchema).
 */
export type InferType<T extends ISchema> = T extends { _type?: infer U } ? U : never;

export interface ParseResult<T> {
  success: boolean;
  data?: T;
  error?: ErrorProps;
}