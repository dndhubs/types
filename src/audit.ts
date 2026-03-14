// File: @dndhub/audit/src/types/index.ts
// Purpose: Base audit types for compliance logging across DNDHUB ecosystem
// Dependencies: [@dndhub/events, @dndhub/types]

import type {ResourceTaxonomy} from '@dndhub/taxonomy';

/**
 * Base audit event structure
 */
export type AuditEvent = {
  id: string;
  timestamp: Date;
  actor: AuditActor;
  action: AuditAction;
  resource: AuditResource;
  result: AuditResult;
  retentionDate: number;
  metadata?: Record<string, unknown>;
  complianceFlags?: ComplianceFlag[];
}

/**
 * Actor performing the action
 */
export type AuditActor = {
  type: 'user' | 'service' | 'system';
  id: string;
  name: string;
  ip?: string;
  userAgent?: string;
  session?: string;
}

/**
 * Action being performed
 */
export type AuditAction = 
  | string // Allow extensions to define custom actions
  | CoreAuditAction;

export type CoreAuditAction =
  | 'create' | 'read' | 'update' | 'delete'
  | 'auth.login' | 'auth.logout' 
  | 'permission.grant' | 'permission.revoke';

/**
 * Resource being acted upon
 */
export type AuditResource = {
  type: ResourceTaxonomy;
  id: string;
  name?: string;
  properties?: Record<string, unknown>;
}

/**
 * Result of the action
 */
export type AuditResult = 'success' | 'failure' | 'partial';

/**
 * Compliance standards
 */
export type ComplianceFlag = 'gdpr' | 'hipaa' | 'pci-dss' | 'sox' | 'iso27001';

/**
 * Audit event filter
 */
export type AuditFilter = {
  actors?: Partial<AuditActor>[];
  actions?: AuditAction[];
  resources?: Partial<AuditResource>[];
  results?: AuditResult[];
  complianceFlags?: ComplianceFlag[];
  dateRange?: {
    start?: Date;
    end?: Date;
  };
  limit?: number;
  offset?: number;
  include?: (event: Partial<AuditEvent>) => boolean;
  exclude?: (event: Partial<AuditEvent>) => boolean;
  redact?: (event: AuditEvent) => AuditEvent;
}

/**
 * Audit storage interface
 */
export type AuditStorage = {
  write(event: AuditEvent): Promise<void>;
  batchWrite(events: AuditEvent[]): Promise<void>;
  query(criteria: AuditFilter): Promise<AuditEvent[]>;
  archive(before: number): Promise<number>;
  delete(before: number): Promise<number>;
  deleteBeforeDate(date: Date, filter?: AuditFilter): Promise<number>;
}

/**
 * Compliance report
 */
export type ComplianceReport = {
  id: string;
  complianceFlag: ComplianceFlag | 'multi';
  dateRange: { start: Date; end: Date };
  generatedAt: Date;
  events: AuditEvent[];
  summary: {
    overview: string;
    statistics: Record<string, any>;
    recommendations?: string[];
    flagSummaries?: Array<{
      flag: ComplianceFlag;
      summary: any;
    }>;
  };
  metadata?: Record<string, any>;
  signature?: string;
}

/**
 * Retention policy
 */
export type RetentionPolicy = {
  name: string;
  action: 'delete' | 'archive';
  retentionDays: number;
  filter?: AuditFilter;
  applyToExisting?: boolean;
}

/**
 * Integrity report
 */
export type IntegrityReport = {
  startDate: Date;
  endDate: Date;
  totalEvents: number;
  validEvents: number;
  invalidEvents: number;
  missingEvents: number;
  brokenChainPoints: Array<{
    eventId: string;
    timestamp: Date;
    expectedHash: string;
    actualHash: string;
  }>;
  issues: Array<{
    eventId: string;
    issue: string;
    timestamp: Date;
    gapDuration?: number;
  }>;
  integrityScore?: number;
  verified?: boolean;
}

/**
 * Data classification for compliance
 */
export type DataClassification = {
  containsPII: boolean;
  containsPHI: boolean;
  containsPCI: boolean;
  sensitivityLevel: 'public' | 'internal' | 'confidential' | 'restricted';
  dataTypes: string[];
}

/**
 * Compliance rule definition
 */
export type ComplianceRule = {
  flag: ComplianceFlag;
  name: string;
  requiredFields: string[];
  redactedFields: string[];
  retentionDays: number;
  additionalChecks?: (event: AuditEvent) => boolean;
}

/**
 * Audit logger configuration
 */
export type AuditLoggerConfig = {
  enabled: boolean;
  level: 'minimal' | 'standard' | 'detailed' | 'full';
  storage: AuditStorage;
  filters?: AuditFilter[];
  retention?: {
    duration: number;
    archiveAfter?: number;
    deleteAfter?: number;
  };
  destination?: string;
  flushInterval?: number;
  compliance?: {
    standards: ComplianceFlag[];
    dataClassification?: boolean;
    encryption?: boolean;
    tamperProof?: boolean;
  };
  performanceThreshold?: number;
}

/**
 * Enhanced audit event with security features
 */
export type SecureAuditEvent = AuditEvent & {
  hash?: string;
  previousHash?: string;
  signature?: string;
  classification?: DataClassification;
  retentionDate?: number;
  encryptedFields?: string[];
  encrypted?: boolean;
  encryptedData?: string;
  iv?: string;
  authTag?: string;
}