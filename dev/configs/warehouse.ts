import type { BaseStorageOptions } from '../index.js';

type WarehouseKeys =
  | 'bigquery'
  | 'databricks'
  | 'postgres'
  | 'snowflake'
  | 'redshift'
  | 'trino'
  | 'dataorb'
  | 'synapse'
  | 'athena';

type WarehouseStorageConfigUnion =
  | DataorbWarehouseStorageConfig
  | BigQueryWarehouseStorageConfig
  | DatabricksWarehouseStorageConfig
  | PostgreWarehouseStorageConfig
  | SnowflakeWarehouseStorageConfig
  | RedshiftWarehouseStorageConfig
  | TrinoWarehouseStorageConfig
  | SynapseWarehouseStorageConfig
  | AthenaWarehouseStorageConfig;

export interface WarehouseStorageObject {
  default?: DataorbWarehouseStorageConfig;
  bigquery?: BigQueryWarehouseStorageConfig;
  databricks?: DatabricksWarehouseStorageConfig;
  postgre?: PostgreWarehouseStorageConfig;
  snowflake?: SnowflakeWarehouseStorageConfig;
  redshift?: RedshiftWarehouseStorageConfig;
  trino?: TrinoWarehouseStorageConfig;
  dataorb?: DataorbWarehouseStorageConfig;
  synapse?: SynapseWarehouseStorageConfig;
  athena?: AthenaWarehouseStorageConfig;
  // Generic keys like "athena-1", "dataorb-2", etc.
  [key: `${WarehouseKeys}-${number}`]: WarehouseStorageConfigUnion;
}

export type WarehouseStorageOptions = BaseStorageOptions & {
  // Efficiency
  compress?: boolean;                // Whether to compress the data
  compressionLevel?: 'low' | 'medium' | 'high';  // Level of compression
  compressionAlgorithm?: 'gzip' | 'brotli' | 'lz4' | string;  // Compression algorithm
  compressionThreshold?: number;     // Size threshold to trigger compression
  
  // Data management
  priority?: 'high' | 'medium' | 'low' | number;  // Priority for retrieval/eviction
  validation?: {                     // Data validation
    schema?: any;                    // JSON Schema or validation rules
    strict?: boolean;                // If true, fail on validation errors
  };
  versioning?: {                     // Version control for data
    enabled?: boolean;
    maxVersions?: number;
    strategy?: 'replace' | 'merge' | 'delta';
  };
  
  // Performance
  batchSize?: number;                // Size for batch operations
  bulkOperations?: boolean;          // Enable bulk operations
  
  // Concurrency
  isolationLevel?: 'serializable' | 'snapshot' | 'repeatable' | 'read-committed';  // Isolation level
  
  // Rate limiting
  rateLimit?: {
    enabled?: boolean;
    maxOperations?: number;          // Max operations
    timeWindow?: number;             // Time window in milliseconds
    strategy?: 'reject' | 'queue' | 'throttle';  // What to do when limit is reached
  };
  
  // Warehouse-specific
  caching?: {
    enabled?: boolean;
    resultCache?: boolean;           // Cache query results
    metadataCache?: boolean;         // Cache metadata
    ttl?: number;                    // Cache TTL
  };
  costManagement?: {
    budgetLimit?: number;            // Budget limit
    alertThreshold?: number;         // Alert threshold percentage
    autoSuspend?: boolean;           // Auto-suspend on budget limit
  };
  dataGovernance?: {
    dataLineage?: boolean;           // Track data lineage
    sensitivity?: 'public' | 'internal' | 'confidential' | 'restricted';  // Data sensitivity
    compliancePolicies?: string[];   // Compliance policies
  };
  workloadManagement?: {
    enabled?: boolean;
    resourcePools?: Array<{
      name: string;
      maxConcurrency?: number;
      minResources?: number;
      maxResources?: number;
    }>;
    scheduledScaling?: Array<{
      time: string;                  // Time of day (e.g., "13:00")
      scale: number;                 // Scale factor
    }>;
  };
};

export interface WarehouseStorageObject {
  bigquery?: BigQueryWarehouseStorageConfig;
  databricks?: DatabricksWarehouseStorageConfig;
  postgre?: PostgreWarehouseStorageConfig;
  snowflake?: SnowflakeWarehouseStorageConfig;
  redshift?: RedshiftWarehouseStorageConfig;
  trino?: TrinoWarehouseStorageConfig;
  dataorb?: DataorbWarehouseStorageConfig;
  synapse?: SynapseWarehouseStorageConfig;
  athena?: AthenaWarehouseStorageConfig;
}

// Google BigQuery Warehouse Configuration
export type BigQueryWarehouseStorageConfig = {
  projectId: string;
  dataset: string;
  tables: WarehouseTablesConfig;
  credentials?: Record<string, any>;
  
  // Warehouse-specific features
  sharding?: {
    enabled?: boolean;
    strategy?: 'hash' | 'range' | 'time' | 'custom';  // Sharding strategy
    shardKey?: string;              // Shard key
    numberOfShards?: number;        // Number of shards
    timePartitioning?: {
      type?: 'DAY' | 'HOUR' | 'MONTH' | 'YEAR';
      field?: string;
      expirationMs?: number;
    };
  };
  indexing?: {
    indices?: Array<{               // Indices configuration
      name: string;
      fields: string[];
      unique?: boolean;
      sparse?: boolean;
      type?: 'btree' | 'hash' | 'text' | 'geo';
    }>;
    autoIndex?: boolean;            // Auto-create indices
    searchIndexes?: Array<{
      name: string;
      columns: string[];
    }>;
  };
  aggregationPipeline?: {
    enabled?: boolean;
    precomputed?: Record<string, any[]>;  // Precomputed aggregations
    refreshInterval?: number;       // Refresh interval for precomputed aggregations
    materializedViews?: Array<{
      name: string;
      query: string;
      refreshType?: 'ON_DEMAND' | 'AUTO';
    }>;
  };
  partialUpdates?: {
    enabled?: boolean;
    supportedOperators?: string[];  // Supported update operators
    optimisticLocking?: boolean;    // Use optimistic locking
    mergeStrategy?: 'upsert' | 'insertOnly' | 'updateOnly';
  };
  queryOptimization?: {
    enabled?: boolean;
    queryCache?: boolean;           // Cache query results
    explainQueries?: boolean;       // Log query explanations
    slowQueryThreshold?: number;    // Threshold for slow queries
    costOptimizer?: boolean;        // Use cost-based optimizer
    autoClusterBy?: string[];       // Auto-clustering columns
  };
  dataLifecycle?: {
    enabled?: boolean;
    archiveAfter?: number;          // Archive after days
    deleteAfter?: number;           // Delete after days
    archiveStorage?: string;        // Archive storage location
    automatedDataRetention?: boolean;
  };
  
  // Universal features
  options?: WarehouseStorageOptions;
};

// Databricks Warehouse Configuration
export type DatabricksWarehouseStorageConfig = {
  workspaceUrl: string;
  token: string;
  catalog: string;
  schema: string;
  tables: WarehouseTablesConfig;
  credentials?: Record<string, any>;
  
  // Warehouse-specific features
  clusterConfig?: {
    size?: 'small' | 'medium' | 'large' | 'custom';
    autoScale?: {
      enabled?: boolean;
      minWorkers?: number;
      maxWorkers?: number;
    };
    sparkVersion?: string;
    nodeType?: string;
    terminationGracePeriod?: number;  // Minutes before idle termination
  };
  deltaLake?: {
    enabled?: boolean;
    optimizeWrite?: boolean;
    autoCompact?: boolean;
    vacuumRetentionHours?: number;
    enableChangeDataFeed?: boolean;
  };
  photon?: {
    enabled?: boolean;
    acceleratedQueries?: boolean;
  };
  unity?: {
    enabled?: boolean;
    shareCatalog?: boolean;
    externalSources?: string[];
  };
  queryOptimization?: {
    enabled?: boolean;
    adaptiveQueryExecution?: boolean;
    costBasedOptimizer?: boolean;
    caching?: boolean;
    slowQueryThreshold?: number;
  };
  dataLifecycle?: {
    enabled?: boolean;
    archiveAfter?: number;          // Archive after days
    deleteAfter?: number;           // Delete after days
    archiveStorage?: string;        // Archive storage location
    retention?: {
      enabled?: boolean;
      days?: number;
    };
  };
  
  // Universal features
  options?: WarehouseStorageOptions;
};

// PostgreSQL Warehouse Configuration
export type PostgreWarehouseStorageConfig = {
  host: string;
  port: number;
  database: string;
  schema: string;
  user: string;
  password: string;
  tables: WarehouseTablesConfig;
  credentials?: Record<string, any>;
  
  // Warehouse-specific features
  pooling?: {
    enabled?: boolean;
    min?: number;
    max?: number;
    idleTimeoutMillis?: number;
  };
  replication?: {
    enabled?: boolean;
    type?: 'logical' | 'physical';
    slots?: string[];
    readReplicas?: string[];
  };
  extensions?: {
    enabled?: boolean;
    list?: string[];  // e.g., ['postgis', 'timescaledb', 'pg_stat_statements']
  };
  queryOptimization?: {
    enabled?: boolean;
    vacuumStrategy?: 'auto' | 'manual';
    analyzeStrategy?: 'auto' | 'manual';
    queryPlanCache?: boolean;
    parallelQueries?: boolean;
    slowQueryThreshold?: number;
  };
  partitioning?: {
    enabled?: boolean;
    strategy?: 'range' | 'list' | 'hash';
    columns?: string[];
  };
  foreignDataWrappers?: {
    enabled?: boolean;
    servers?: Array<{
      name: string;
      type: string;
      options: Record<string, any>;
    }>;
  };
  
  // Universal features
  options?: WarehouseStorageOptions;
};

// Snowflake Warehouse Configuration
export type SnowflakeWarehouseStorageConfig = {
  account: string;
  username: string;
  password: string;
  warehouse: string;
  database: string;
  schema: string;
  role: string;
  tables: WarehouseTablesConfig;
  credentials?: Record<string, any>;
  
  // Warehouse-specific features
  warehouseSize?: 'XS' | 'S' | 'M' | 'L' | 'XL' | '2XL' | '3XL' | '4XL';
  scaling?: {
    autoSuspend?: number;  // Seconds of inactivity before suspending
    autoResume?: boolean;
    minClusterCount?: number;
    maxClusterCount?: number;
    scalingPolicy?: 'standard' | 'economy';
  };
  dataSharing?: {
    enabled?: boolean;
    shares?: string[];
    providers?: string[];
  };
  timeTravel?: {
    enabled?: boolean;
    retentionDays?: number;  // Days to retain historical data
  };
  zeroCloning?: {
    enabled?: boolean;
    sourceObjects?: string[];
  };
  dataGovernance?: {
    rowAccessPolicies?: boolean;
    columnMasking?: boolean;
    tagging?: boolean;
  };
  queryOptimization?: {
    enabled?: boolean;
    resultCache?: boolean;
    searchOptimization?: boolean;
    queryCaching?: boolean;
  };
  
  // Universal features
  options?: WarehouseStorageOptions;
};

// Amazon Redshift Warehouse Configuration
export type RedshiftWarehouseStorageConfig = {
  cluster: string;
  host: string;
  port: number;
  database: string;
  schema: string;
  user: string;
  password: string;
  tables: WarehouseTablesConfig;
  region: string;
  credentials?: Record<string, any>;
  
  // Warehouse-specific features
  nodeType?: string;  // e.g., 'dc2.large', 'ra3.xlplus'
  clusterConfig?: {
    numberOfNodes?: number;
    elastic?: boolean;
    concurrency?: number;
    autoWlm?: boolean;
  };
  workloadManagement?: {
    enabled?: boolean;
    queues?: Array<{
      name: string;
      memory?: number;  // Percent of total memory
      concurrency?: number;
      userGroups?: string[];
      timeout?: number;  // Query timeout in milliseconds
    }>;
  };
  vacuumStrategy?: {
    auto?: boolean;
    threshold?: number;  // Percent of unsorted rows to trigger VACUUM
    schedule?: string;  // Cron expression
  };
  spectralScaling?: {
    enabled?: boolean;
    maxConcurrency?: number;
  };
  datasharing?: {
    enabled?: boolean;
    producers?: string[];
    consumers?: string[];
  };
  queryOptimization?: {
    enabled?: boolean;
    distKey?: string;
    sortKey?: string[];
    compressionEncodings?: Record<string, string>;
    resultCaching?: boolean;
  };
  
  // Universal features
  options?: WarehouseStorageOptions;
};

// Trino Warehouse Configuration
export type TrinoWarehouseStorageConfig = {
  host: string;
  port: number;
  catalog: string;
  schema: string;
  user: string;
  password?: string;
  tables: WarehouseTablesConfig;
  credentials?: Record<string, any>;
  
  // Warehouse-specific features
  coordinatorConfig?: {
    memoryLimit?: string;
    cpuQuota?: number;
    taskConcurrency?: number;
  };
  workerConfig?: {
    count?: number;
    memoryLimit?: string;
    cpuQuota?: number;
  };
  connectors?: {
    enabled?: boolean;
    types?: Array<{
      name: string;
      type: string;  // e.g., 'hive', 'mysql', 'mongodb'
      properties: Record<string, string>;
    }>;
  };
  sessionProperties?: Record<string, string>;
  queryOptimization?: {
    enabled?: boolean;
    joinDistributionType?: 'automatic' | 'partitioned' | 'broadcast';
    joinReorderingStrategy?: 'automatic' | 'eliminate-cross-joins' | 'cost-based';
    optimizerTimeout?: number;  // Timeout in milliseconds
  };
  resourceGroups?: {
    enabled?: boolean;
    groups?: Array<{
      name: string;
      softMemoryLimit?: string;
      hardMemoryLimit?: string;
      maxQueuedQueries?: number;
      maxRunningQueries?: number;
    }>;
  };
  
  // Universal features
  options?: WarehouseStorageOptions;
};

// DataOrb Warehouse Configuration (in-house solution)
export type DataorbWarehouseStorageConfig = {
  region: string;
  projectId: string;
  tables: WarehouseTablesConfig;
  credentials?: Record<string, any>;
  
  // DataOrb-specific features
  ingestionPipelines?: {
    enabled?: boolean;
    batchSize?: number;
    frequency?: 'realtime' | 'hourly' | 'daily' | 'custom';
    customSchedule?: string;  // Cron expression for custom frequency
    transformations?: Record<string, string>;  // Named transformation functions
    validationRules?: Record<string, any>;  // Schema validation rules
  };
  distributedCompute?: {
    enabled?: boolean;
    nodeCount?: number;
    autoScale?: {
      enabled?: boolean;
      minNodes?: number;
      maxNodes?: number;
      scaleUpThreshold?: number;  // CPU/memory percentage to trigger scale up
      scaleDownThreshold?: number;  // CPU/memory percentage to trigger scale down
    };
    processingFramework?: 'spark' | 'presto' | 'flink' | 'native';
  };
  hybridStorage?: {
    enabled?: boolean;
    hotTierDays?: number;  // Days to keep in hot storage
    warmTierDays?: number;  // Days to keep in warm storage
    coldTierDays?: number;  // Days to keep in cold storage
    archiveTierDays?: number;  // Days to keep in archive storage
    tierTransitionMode?: 'auto' | 'manual';
  };
  mlFeatureStore?: {
    enabled?: boolean;
    featureSets?: Array<{
      name: string;
      entities: string[];
      features: string[];
      onlineServing?: boolean;
    }>;
    cachingStrategy?: 'none' | 'online' | 'hybrid';
  };
  dataQuality?: {
    enabled?: boolean;
    profiling?: boolean;
    anomalyDetection?: boolean;
    schemaEvolution?: boolean;
    alerts?: {
      enabled?: boolean;
      channels?: string[];  // Notification channels
      severity?: 'low' | 'medium' | 'high' | 'critical';
    };
  };
  queryOptimization?: {
    enabled?: boolean;
    adaptiveExecution?: boolean;
    cachingStrategy?: 'none' | 'result' | 'metadata' | 'both';
    costBasedOptimizer?: boolean;
    federatedQueries?: boolean;
  };
  
  // Universal features
  options?: WarehouseStorageOptions;
};

// Azure Synapse Analytics Configuration
export type SynapseWarehouseStorageConfig = {
  serverName: string;
  databaseName: string;
  username: string;
  password: string;
  resourceGroup: string;
  tables: WarehouseTablesConfig;
  credentials?: Record<string, any>;
  
  // Synapse-specific features
  dedicatedPool?: {
    enabled?: boolean;
    serviceLevelObjective?: string;  // e.g., 'DW100c', 'DW1000c'
    pauseSchedule?: {
      enabled?: boolean;
      pauseTime?: string;  // Time to pause (e.g., '22:00')
      resumeTime?: string;  // Time to resume (e.g., '08:00')
      timeZone?: string;
    };
  };
  serverlessPool?: {
    enabled?: boolean;
    maxDataProcessingUnits?: number;
  };
  sparkPool?: {
    enabled?: boolean;
    nodeSize?: string;  // e.g., 'Small', 'Medium', 'Large'
    nodeCount?: number;
    autoScale?: {
      enabled?: boolean;
      minNodeCount?: number;
      maxNodeCount?: number;
    };
  };
  polybase?: {
    enabled?: boolean;
    externalDataSources?: Array<{
      name: string;
      type: string;  // e.g., 'HADOOP', 'BLOB_STORAGE'
      location: string;
      credentials?: Record<string, any>;
    }>;
  };
  dataFlow?: {
    enabled?: boolean;
    integrationRuntimes?: string[];
    refreshSchedule?: string;  // Cron expression
  };
  queryOptimization?: {
    enabled?: boolean;
    distributionType?: 'hash' | 'round_robin' | 'replicate';
    distributionColumn?: string;
    indexType?: 'clustered' | 'clustered columnstore' | 'heap';
    statistics?: boolean;
  };
  
  // Universal features
  options?: WarehouseStorageOptions;
};

// Amazon Athena Configuration
export type AthenaWarehouseStorageConfig = {
  region: string;
  s3OutputLocation: string;
  workGroup: string;
  database: string;
  tables: WarehouseTablesConfig;
  credentials?: Record<string, any>;
  
  // Athena-specific features
  queryExecutionConfig?: {
    bytesScannedCutoffPerQuery?: number;  // Maximum bytes scanned per query
    enforceBytesScannedCutoff?: boolean;
  };
  resultConfig?: {
    encryptionOption?: 'SSE_S3' | 'SSE_KMS' | 'CSE_KMS';
    kmsKey?: string;
  };
  federated?: {
    enabled?: boolean;
    connectors?: Array<{
      name: string;
      sourceType: string;  // e.g., 'mysql', 'postgresql', 'elasticsearch'
      connectionString: string;
    }>;
  };
  dataFormats?: {
    defaultFormat?: 'parquet' | 'orc' | 'json' | 'csv' | 'avro';
    compression?: 'snappy' | 'zlib' | 'gzip' | 'none';
  };
  partitioning?: {
    enabled?: boolean;
    partitionKeys?: string[];
    projectionEnabled?: boolean;
    projectionTypes?: Record<string, string>;  // e.g., {"year": "integer", "month": "integer"}
  };
  queryCatalog?: {
    enabled?: boolean;
    catalogName?: string;
    savedQueries?: Record<string, string>;
  };
  
  // Universal features
  options?: WarehouseStorageOptions;
};

interface TableConfig {
  name: string;
  primaryKey: string;
  indexes: string[];
  ttl: number;
}

interface WarehouseTablesConfig {
  analytics: TableConfig;
  apiTransactionLogs: TableConfig;
  userJourneyMaps: TableConfig;
  seoPerformance: TableConfig;
  healthMonitoring: TableConfig;
}

export type WarehouseStorageProps = {}