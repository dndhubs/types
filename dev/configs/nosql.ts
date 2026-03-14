import type { BaseDriverConfig } from './index.js';

// --- NoSQL Drivers ---
export type CassandraDriverConfig = BaseDriverConfig & {
  contactPoints: string[];
  localDataCenter?: string;
  keyspace: string;
  credentials?: { username: string; password: string };
  consistency?: string;
  queryOptions?: Record<string, any>;
};

export type DocumentDBDriverConfig = BaseDriverConfig & {
  endpoint: string;
  key: string;
  databaseId: string;
  collectionId: string;
  offerThroughput?: number;
  consistencyLevel?: string;
};

export type KeyValueDriverConfig = BaseDriverConfig & {
  codec?: 'json' | 'binary' | 'string' | 'custom';
  serializer?: (value: any) => any;
  deserializer?: (value: any) => any;
};

export type WideColumnDriverConfig = BaseDriverConfig & {
  zookeeperQuorum?: string;
  clientPort?: number;
  zkNodeParent?: string;
  tablePrefix?: string;
};

export type MongoDBDriverConfig = BaseDriverConfig & {
  uri: string;
  dbName: string;
  collection: string;
  replicaSet?: string;
  w?: number | string;
  wtimeout?: number;
  readPreference?: string;
  maxStalenessSeconds?: number;
};

export type RedisDriverConfig = BaseDriverConfig & {
  host?: string;
  port?: number;
  password?: string;
  db?: number;
  keyPrefix?: string;
  tls?: boolean | Record<string, any>;
  cluster?: boolean;
  sentinels?: Array<{ host: string; port: number }>;
  sentinelPassword?: string;
  sentinelName?: string;
};

export type MemcachedDriverConfig = BaseDriverConfig & {
  servers: string[];
  options?: {
    retries?: number;
    timeout?: number;
    reconnect?: number;
    maxValue?: number;
  };
};

export type DynamoDBDriverConfig = BaseDriverConfig & {
  accessKeyId?: string;
  secretAccessKey?: string;
  region: string;
  tableName: string;
  endpoint?: string;
  capacityUnits?: {
    read: number;
    write: number;
  };
  billing?: 'provisioned' | 'onDemand';
};

export type CouchBaseDriverConfig = BaseDriverConfig & {
  connectionString: string;
  bucket: string;
  username?: string;
  password?: string;
  scope?: string;
  collection?: string;
  operationTimeout?: number;
};

export type CosmosDBDriverConfig = BaseDriverConfig & {
  endpoint: string;
  key: string;
  databaseId: string;
  containerId: string;
  partitionKey?: string;
  api?: 'sql' | 'mongodb' | 'table' | 'gremlin' | 'cassandra';
  consistencyLevel?: string;
};

export type FireBaseDriverConfig = BaseDriverConfig & {
  projectId: string;
  databaseURL?: string;
  serviceAccount?: Record<string, any>;
  collection?: string;
  emulator?: {
    host: string;
    port: number;
  };
};

export type ArangoDBDriverConfig = BaseDriverConfig & {
  url: string;
  database: string;
  collection?: string;
  username?: string;
  password?: string;
  aql?: {
    bindVars?: Record<string, any>;
    options?: Record<string, any>;
  };
};