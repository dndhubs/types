// types/index.d.ts
import type {
   CoreErrorSeverity, ErrorRuntimeTaxonomy, CoreErrorCategory, LogLevelTaxonomy,
  CoreTransferStep, CoreErrorStatus, VersionTaxonomy,LibraryTaxonomy,
    CoreErrorType, ErrorColorSemanticTaxonomy,
  ErrorFeatureTaxonomy, ErrorTestTypeTaxonomy, CAPECAttackPatternTypeTaxonomy, 
  CWELevelTaxonomy, WASCThreatClassificationTaxonomy
} from '@dndhub/taxonomy';

// ===== Error Structure Types =====

/**
 * Immutable core attributes for error identity matching.
 * Only contains core taxonomy fields that define error identity.
 */
export interface ErrorAttributes {
  name?: string;
  status?: CoreErrorStatus;
  severity?: CoreErrorSeverity;
  category?: CoreErrorCategory;
  type?: CoreErrorType;
  attackPatternType?: CAPECAttackPatternTypeTaxonomy;
  weaknessLevel?: CWELevelTaxonomy;
  threatClassification?: WASCThreatClassificationTaxonomy;
  
  // Additional security context
  attackVector?: 'network' | 'adjacent' | 'local' | 'physical';
  attackComplexity?: 'low' | 'high';
  privilegesRequired?: 'none' | 'low' | 'high';
  userInteraction?: 'none' | 'required';
  
  // Mapping references
  capecId?: string;  // e.g., "CAPEC-66"
  cweId?: string;    // e.g., "CWE-89"
  owaspId?: string;  // e.g., "A03:2021"
}

/**
 * Mutable metadata with custom taxonomy support.
 * Allows flexibility for developer-specific fields.
 */
export interface ErrorMetadata {
  message?: string;
  level?: LogLevelTaxonomy;
  title?: string;
  library?: LibraryTaxonomy;
  color?: ErrorColorSemanticTaxonomy;
  description?: string;
  documentationUrl?: string;
  fix?: string;
  version?: VersionTaxonomy;
  feature?: ErrorFeatureTaxonomy;
  test?: ErrorTestTypeTaxonomy;
  step?: CoreTransferStep;
  // Security-specific metadata
  threatIndicators?: string[];
  attackSignature?: string;
  mitigationSteps?: string[];
  detectionPattern?: string;
  [key: string]: any; // For extensibility
}

/**
 * Error context for runtime information
 */
export interface ErrorContext {
  timestamp?: number;
  environment?: string;
  processId?: number;
  hostname?: string;
  stack?: string;
  url?: string;
  method?: string;
  headers?: Record<string, string>;
  data?: any;
  userId?: string;
  sessionId?: string;
  routeId?: string;
  ipAddress?: string;
  deviceFingerprint?: {
    userAgent?: string;
    [key: string]: any;
  };
  cause?: Error;
  [key: string]: any;
}

/**
 * Core error properties structure
 */
export interface ErrorProps {
  code: string;
  runtime: ErrorRuntimeTaxonomy;
  consoleLog: boolean;
  serverLog: boolean;
  attributes?: Readonly<ErrorAttributes>; // Immutable
  metadata?: ErrorMetadata;
  context?: ErrorContext;
  occurrences?: number;
  base_code?: string;
}

/*****
 * Dynamic base system - assign runtime code 
 * (e.g., 'router' = 1, errors 10000-19999; 'client' = 2, 20000-29999). 
 * Reserves 9999 per runtime, expandable to 99999 if needed (e.g., 100000-199999 for 'router'). 
 * For new runtimes (e.g., 'event' if added), start at next multiple (e.g., 15xxxx).
 */
export type ErrorObject = {
  unknown?: Record<string, ErrorProps>;  // 0xxxx (00001-09999)
  router?: Record<string, ErrorProps>;   // 1xxxx
  client?: Record<string, ErrorProps>;   // 2xxxx
  server?: Record<string, ErrorProps>;   // 3xxxx
  universal?: Record<string, ErrorProps>; // 4xxxx
  cli?: Record<string, ErrorProps>;      // 5xxxx
  fluxr?: Record<string, ErrorProps>;    // 6xxxx
  synai?: Record<string, ErrorProps>;    // 7xxxx
  build?: Record<string, ErrorProps>;    // 8xxxx
  test?: Record<string, ErrorProps>;     // 9xxxx
  deploy?: Record<string, ErrorProps>;   // 10xxxx
  edge?: Record<string, ErrorProps>;     // 11xxxx
  worker?: Record<string, ErrorProps>;   // 12xxxx
  mobile?: Record<string, ErrorProps>;   // 13xxxx
  hybrid?: Record<string, ErrorProps>;   // 14xxxx
  starr?: Record<string, ErrorProps>;   // 15xxxx
};

export interface DOMSpecConfiguration {
  doms: string;
  info: {
    title: string;
    version: string;
    description: string;
    root: boolean;
    contact?: Record<string, any>;
    license?: Record<string, any>;
    termsOfService?: string;
    metadata?: Record<string, any>;
  };
  error: ErrorObject;
}

/**
 * DomsError interface that all error classes must implement
 */
export interface DomErrorProps {
  getErrorProps(): ErrorProps;
  getErrorMetadata(): ErrorMetadata;
  getErrorContext(): ErrorContext;
  toJSON(): Record<string, any>;
  console(message: string, level?: LogLevelTaxonomy, errorDetails?: ErrorProps): Promise<void>;
}