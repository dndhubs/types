import type { BaseDriverConfig } from './index.js';
import type { PostgreSQLDriverConfig } from './sql.js';

// --- Timeseries Drivers ---
export type InfluxDBDriverConfig = BaseDriverConfig & {
  url: string;
  token?: string;
  org?: string;
  bucket?: string;
  precision?: 'ns' | 'us' | 'ms' | 's' | 'm' | 'h';
  username?: string;
  password?: string;
};

export type TimescaleDBDriverConfig = PostgreSQLDriverConfig & {
  chunkTimeInterval?: string;
  compressionEnabled?: boolean;
  retentionPolicy?: string;
};

export type QuestDBDriverConfig = PostgreSQLDriverConfig & {
  ilpPort?: number; // For ingestion
  minPartitionSize?: string;
};

export type DruidDriverConfig = BaseDriverConfig & {
  brokerUrl: string;
  coordinatorUrl?: string;
  overlordUrl?: string;
  dataSource: string;
  basicAuth?: {
    username: string;
    password: string;
  };
};

export type OpenTSDBDriverConfig = BaseDriverConfig & {
  host: string;
  port?: number;
  path?: string;
  metrics?: string[];
  tsuids?: string[];
  aggregator?: string;
  rate?: boolean;
};