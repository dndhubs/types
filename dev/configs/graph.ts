import type { BaseDriverConfig } from './index.js';

// --- Graph Drivers ---
export type Neo4jDriverConfig = BaseDriverConfig & {
  uri: string;
  username?: string;
  password?: string;
  database?: string;
  encrypted?: boolean;
  maxTransactionRetryTime?: number;
  maxConnectionPoolSize?: number;
};

export type GremlinDriverConfig = BaseDriverConfig & {
  endpoint: string;
  port?: number;
  username?: string;
  password?: string;
  traversalSource?: string;
  ssl?: boolean;
  serializer?: string;
};

// ArangoDB already defined in NoSQL Drivers

export type DgraphDriverConfig = BaseDriverConfig & {
  endpoints: string[];
  credentials?: {
    username?: string;
    password?: string;
    apiKey?: string;
  };
  tls?: boolean;
  debug?: boolean;
};

export type TigerGraphDriverConfig = BaseDriverConfig & {
  host: string;
  port?: number;
  username?: string;
  password?: string;
  graphName: string;
  secret?: string;
  token?: string;
  restppPort?: number;
  gsqlPort?: number;
};