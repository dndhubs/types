import type { BaseDriverConfig } from './index.js';

// --- Message Queue Drivers ---
export type RabbitMQDriverConfig = BaseDriverConfig & {
  url: string;
  queue?: string;
  exchange?: string;
  routingKey?: string;
  prefetch?: number;
  persistent?: boolean;
  durable?: boolean;
  vhost?: string;
};

export type KafkaDriverConfig = BaseDriverConfig & {
  brokers: string[];
  clientId?: string;
  topic?: string;
  groupId?: string;
  ssl?: boolean | Record<string, any>;
  sasl?: {
    mechanism: 'plain' | 'scram-sha-256' | 'scram-sha-512';
    username: string;
    password: string;
  };
};

export type SQSDriverConfig = BaseDriverConfig & {
  accessKeyId?: string;
  secretAccessKey?: string;
  region: string;
  queueUrl: string;
  visibilityTimeout?: number;
  waitTimeSeconds?: number;
  maxNumberOfMessages?: number;
};

export type AzureServiceBusDriverConfig = BaseDriverConfig & {
  connectionString?: string;
  queueName?: string;
  topicName?: string;
  subscriptionName?: string;
  maxDeliveryCount?: number;
  lockDuration?: number;
};

export type NATSDriverConfig = BaseDriverConfig & {
  servers: string | string[];
  subject?: string;
  queue?: string;
  user?: string;
  pass?: string;
  token?: string;
  tls?: boolean | Record<string, any>;
  reconnect?: boolean;
  reconnectTimeWait?: number;
};

// Redis already defined in NoSQL Drivers

export type MQTTDriverConfig = BaseDriverConfig & {
  brokerUrl: string;
  clientId?: string;
  topic?: string;
  username?: string;
  password?: string;
  clean?: boolean;
  qos?: 0 | 1 | 2;
  protocol?: 'mqtt' | 'mqtts' | 'ws' | 'wss';
};