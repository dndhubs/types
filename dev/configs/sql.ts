// --- SQL Drivers ---
export type SQLBaseDriverConfig = {
  host?: string;
  port?: number;
  database: string;
  username?: string;
  password?: string;
  connectionLimit?: number;
  ssl?: boolean | Record<string, any>;
  schema?: string;
  queryTimeout?: number;
  connectionPooling?: boolean;
}

export type MySQLDriverConfig = SQLBaseDriverConfig & {
  multipleStatements?: boolean;
  socketPath?: string;
};

export type PostgreSQLDriverConfig = SQLBaseDriverConfig & {
  statement_timeout?: number;
  idleInTransactionSessionTimeout?: number;
  application_name?: string;
};

export type SQLiteDriverConfig = SQLBaseDriverConfig & {
  filename: string;
  mode?: number;
  driver?: string;
  verbose?: boolean;
  journalMode?: 'DELETE' | 'TRUNCATE' | 'PERSIST' | 'MEMORY' | 'WAL' | 'OFF';
};

export type SQLServerDriverConfig = SQLBaseDriverConfig & {
  instanceName?: string;
  trustServerCertificate?: boolean;
  encrypt?: boolean;
  driver?: string;
};

export type OracleDriverConfig = SQLBaseDriverConfig & {
  serviceName?: string;
  connectString?: string;
  poolMin?: number;
  poolMax?: number;
  poolIncrement?: number;
};

export type MariaDBDriverConfig = MySQLDriverConfig & {
  compress?: boolean;
  foundRows?: boolean;
};

export type CockroachDBDriverConfig = PostgreSQLDriverConfig & {
  retryStrategy?: 'simple' | 'exponential' | 'custom';
};

export type DB2DriverConfig = SQLBaseDriverConfig & {
  dsn?: string;
  driver?: string;
  isolation?: number;
};

export type SAPHANADriverConfig = SQLBaseDriverConfig & {
  hdbOptions?: Record<string, any>;
  autoCommit?: boolean;
};

export type SnowflakeDriverConfig = SQLBaseDriverConfig & {
  account: string;
  warehouse: string;
  role?: string;
  clientSessionKeepAlive?: boolean;
};

export type RedshiftDriverConfig = PostgreSQLDriverConfig & {
  iamAuth?: boolean;
  clusterIdentifier?: string;
};

export type BigQueryDriverConfig = SQLBaseDriverConfig & {
  projectId: string;
  keyFilename?: string;
  credentials?: Record<string, any>;
  location?: string;
  datasetId?: string;
  maximumBillingTier?: number;
};

export type H2DriverConfig = SQLBaseDriverConfig & {
  inMemory?: boolean;
  ifExists?: boolean;
  autoServer?: boolean;
};

export type FirebirdDriverConfig = SQLBaseDriverConfig & {
  pageSize?: number;
  dialect?: number;
  charSet?: string;
};

export type SyBaseDriverConfig = SQLBaseDriverConfig & {
  appName?: string;
  tds?: string;
};

export type PrestoDriverConfig = SQLBaseDriverConfig & {
  catalog?: string;
  useSsl?: boolean;
  clientTags?: string[];
};

export type TeradataDriverConfig = SQLBaseDriverConfig & {
  sessionMode?: string;
  logMech?: string;
  maxPool?: number;
};