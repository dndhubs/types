import type { BaseStorageOptions } from '../../src/index.js';

type CloudStorageKeys =
  | 'cloudfront'
  | 'googlecloud'
  | 'azure'
  | 'cloudflare'
  | 'akamai'
  | 'dataorb'
  | 'fastly'
  | 'stackpath';

type CloudStorageConfigUnion =
  | DataorbCloudStorageConfig
  | CloudfrontStorageConfig
  | GoogleCloudStorageConfig
  | AzureCloudStorageConfig
  | CloudflareStorageConfig
  | AkamaiStorageConfig
  | FastlyStorageConfig
  | StackPathStorageConfig;

export interface CloudStorageObject {
  default?: DataorbCloudStorageConfig;
  cloudfront?: CloudfrontStorageConfig;
  googlecloud?: GoogleCloudStorageConfig;
  azure?: AzureCloudStorageConfig;
  cloudflare?: CloudflareStorageConfig;
  akamai?: AkamaiStorageConfig;
  dataorb?: DataorbCloudStorageConfig;
  fastly?: FastlyStorageConfig;
  stackpath?: StackPathStorageConfig;
  [key: `${CloudStorageKeys}-${number}`]: CloudStorageConfigUnion;
}


export type CDNStorageOptions = BaseStorageOptions & {
  // Efficiency
  compress?: boolean;                // Whether to compress the data
  compressionLevel?: 'low' | 'medium' | 'high';  // Level of compression
  compressionAlgorithm?: 'gzip' | 'brotli' | 'lz4' | string;  // Compression algorithm
  compressionThreshold?: number;     // Size threshold to trigger compression
  compressionRatio?: number;         // Target compression ratio
  compressionHeader?: string;        // HTTP header for compression
  
  // CDN-specific
  cacheControl?: string;             // Cache-Control header value
  contentDelivery?: {
    optimization?: 'speed' | 'size' | 'balanced';  // Delivery optimization
    preload?: boolean;               // Preload resources
    http2Push?: boolean;             // Use HTTP/2 Server Push
  };
  geoDns?: {
    enabled?: boolean;               // Use geographic DNS routing
    failover?: boolean;              // Enable geographic failover
  };
  originShield?: boolean;            // Protect origin server from traffic
  errorPages?: {
    custom?: boolean;                // Use custom error pages
    statusCodes?: number[];          // Status codes to customize
  };
  
  // Performance monitoring
  realtimeMetrics?: boolean;         // Enable real-time metrics
  latencyThreshold?: number;         // Threshold for latency alerts
};

// AWS CloudFront Configuration
export type CloudfrontStorageConfig = {
  provider: 'cloudfront';
  region?: string;
  bucket?: string;
  distributionId?: string;
  credentials?: Record<string, any>;
  
  // CDN-specific features
  edgeCaching?: {
    enabled?: boolean;
    ttl?: number;                   // Edge cache TTL
    regions?: string[];             // Regions to cache in
    purgeStrategy?: 'immediate' | 'scheduled' | 'lazy';  // How to purge cache
    customHeaders?: Record<string, string>; // Custom cache headers
    bypassCache?: string[];         // Patterns to bypass cache
  };
  progressiveLoading?: {
    enabled?: boolean;
    priorityLevels?: number;        // Number of priority levels
    criticalResources?: string[];   // Critical resources to load first
    lazyLoadThreshold?: number;     // Scroll threshold for lazy loading
  };
  bandwidthOptimization?: {
    adaptive?: boolean;             // Adapt to network conditions
    lowBandwidthThreshold?: number; // Threshold for low bandwidth
    lowBandwidthStrategy?: 'reduce-quality' | 'simplify' | 'text-only';  // Strategy for low bandwidth
    imageCompression?: number;      // Image compression level
    autoWebp?: boolean;             // Auto convert images to WebP
  };
  accessControl?: {
    enabled?: boolean;
    rules?: Array<{                 // Access control rules
      pattern: string;
      role: string;
      permission: 'read' | 'write' | 'delete' | 'admin';
    }>;
    defaultPermission?: 'allow' | 'deny';  // Default permission
    signedUrls?: {
      enabled?: boolean;
      expiration?: number;          // Expiration time in seconds
      ipRestriction?: boolean;      // Restrict to specific IPs
    };
  };
  multiRegion?: {
    enabled?: boolean;
    writeRegion?: string;           // Primary write region
    readRegions?: string[];         // Read regions
    consistencyModel?: 'strong' | 'eventual' | 'session';  // Consistency model
    replicationDelay?: number;      // Acceptable replication delay
  };
  redundancy?: {
    enabled?: boolean;
    strategy?: 'multi-region' | 'multi-provider' | 'backup';  // Redundancy strategy
    backupInterval?: number;        // Backup interval
    recoveryPoint?: number;         // Recovery point objective
  };
  
  // Universal features
  options?: CDNStorageOptions;
};

// Google Cloud CDN Configuration
export type GoogleCloudStorageConfig = {
  provider: 'googlecloud';
  region?: string;
  bucket?: string;
  projectId?: string;
  credentials?: Record<string, any>;
  
  // CDN-specific features
  edgeCaching?: {
    enabled?: boolean;
    ttl?: number;
    regions?: string[];
    purgeStrategy?: 'immediate' | 'scheduled' | 'lazy';
    cacheKeyCustomization?: boolean;
  };
  progressiveLoading?: {
    enabled?: boolean;
    priorityLevels?: number;
    criticalResources?: string[];
  };
  bandwidthOptimization?: {
    adaptive?: boolean;
    lowBandwidthThreshold?: number;
    lowBandwidthStrategy?: 'reduce-quality' | 'simplify' | 'text-only';
    videoTranscoding?: {
      enabled?: boolean;
      formats?: string[];
      resolutions?: string[];
    };
  };
  accessControl?: {
    enabled?: boolean;
    rules?: Array<{
      pattern: string;
      role: string;
      permission: 'read' | 'write' | 'delete' | 'admin';
    }>;
    defaultPermission?: 'allow' | 'deny';
    iamIntegration?: boolean;
  };
  multiRegion?: {
    enabled?: boolean;
    writeRegion?: string;
    readRegions?: string[];
    consistencyModel?: 'strong' | 'eventual' | 'session';
  };
  redundancy?: {
    enabled?: boolean;
    strategy?: 'multi-region' | 'multi-provider' | 'backup';
    backupInterval?: number;
  };
  
  // Universal features
  options?: CDNStorageOptions;
};

// Azure CDN Configuration
export type AzureCloudStorageConfig = {
  provider: 'azure';
  region?: string;
  storageAccount?: string;
  containerName?: string;
  credentials?: Record<string, any>;
  
  // CDN-specific features
  edgeCaching?: {
    enabled?: boolean;
    ttl?: number;
    regions?: string[];
    purgeStrategy?: 'immediate' | 'scheduled' | 'lazy';
    rulesEngine?: boolean;
  };
  progressiveLoading?: {
    enabled?: boolean;
    priorityLevels?: number;
    criticalResources?: string[];
  };
  bandwidthOptimization?: {
    adaptive?: boolean;
    lowBandwidthThreshold?: number;
    lowBandwidthStrategy?: 'reduce-quality' | 'simplify' | 'text-only';
    dynamicCompression?: boolean;
  };
  accessControl?: {
    enabled?: boolean;
    rules?: Array<{
      pattern: string;
      role: string;
      permission: 'read' | 'write' | 'delete' | 'admin';
    }>;
    defaultPermission?: 'allow' | 'deny';
    sasTokens?: {
      enabled?: boolean;
      expiryTime?: number;
    };
  };
  multiRegion?: {
    enabled?: boolean;
    writeRegion?: string;
    readRegions?: string[];
    consistencyModel?: 'strong' | 'eventual' | 'session';
  };
  redundancy?: {
    enabled?: boolean;
    strategy?: 'multi-region' | 'multi-provider' | 'backup';
    backupInterval?: number;
    zoneRedundancy?: boolean;
  };
  
  // Universal features
  options?: CDNStorageOptions;
};

// Cloudflare CDN Configuration
export type CloudflareStorageConfig = {
  provider: 'cloudflare';
  accountId?: string;
  zoneId?: string;
  credentials?: Record<string, any>;
  
  // CDN-specific features
  edgeCaching?: {
    enabled?: boolean;
    ttl?: number;
    regions?: string[];
    purgeStrategy?: 'immediate' | 'scheduled' | 'lazy';
    browserCacheTtl?: number;
    cacheLevelBypass?: 'none' | 'basic' | 'simplified' | 'aggressive';
  };
  progressiveLoading?: {
    enabled?: boolean;
    priorityLevels?: number;
    criticalResources?: string[];
    earlyHints?: boolean;
  };
  bandwidthOptimization?: {
    adaptive?: boolean;
    lowBandwidthThreshold?: number;
    lowBandwidthStrategy?: 'reduce-quality' | 'simplify' | 'text-only';
    autoMinify?: {
      html?: boolean;
      css?: boolean;
      js?: boolean;
    };
    brotliCompression?: boolean;
  };
  accessControl?: {
    enabled?: boolean;
    rules?: Array<{
      pattern: string;
      role: string;
      permission: 'read' | 'write' | 'delete' | 'admin';
    }>;
    defaultPermission?: 'allow' | 'deny';
    firewallRules?: Array<{
      expression: string;
      action: 'allow' | 'block' | 'challenge';
    }>;
  };
  multiRegion?: {
    enabled?: boolean;
    writeRegion?: string;
    readRegions?: string[];
    consistencyModel?: 'strong' | 'eventual' | 'session';
  };
  redundancy?: {
    enabled?: boolean;
    strategy?: 'multi-region' | 'multi-provider' | 'backup';
    backupInterval?: number;
  };
  
  // Universal features
  options?: CDNStorageOptions;
};

// Akamai CDN Configuration
export type AkamaiStorageConfig = {
  provider: 'akamai';
  network?: 'production' | 'staging';
  cpCode?: string;
  credentials?: Record<string, any>;
  
  // CDN-specific features
  edgeCaching?: {
    enabled?: boolean;
    ttl?: number;
    regions?: string[];
    purgeStrategy?: 'immediate' | 'scheduled' | 'lazy';
    tieredCaching?: boolean;
  };
  progressiveLoading?: {
    enabled?: boolean;
    priorityLevels?: number;
    criticalResources?: string[];
    adaptiveAcceleration?: boolean;
  };
  bandwidthOptimization?: {
    adaptive?: boolean;
    lowBandwidthThreshold?: number;
    lowBandwidthStrategy?: 'reduce-quality' | 'simplify' | 'text-only';
    imageManager?: {
      enabled?: boolean;
      quality?: number;
      formats?: string[];
    };
  };
  accessControl?: {
    enabled?: boolean;
    rules?: Array<{
      pattern: string;
      role: string;
      permission: 'read' | 'write' | 'delete' | 'admin';
    }>;
    defaultPermission?: 'allow' | 'deny';
    tokenAuthentication?: boolean;
  };
  multiRegion?: {
    enabled?: boolean;
    writeRegion?: string;
    readRegions?: string[];
    consistencyModel?: 'strong' | 'eventual' | 'session';
  };
  redundancy?: {
    enabled?: boolean;
    strategy?: 'multi-region' | 'multi-provider' | 'backup';
    backupInterval?: number;
  };
  
  // Universal features
  options?: CDNStorageOptions;
};

// Fastly CDN Configuration
export type FastlyStorageConfig = {
  provider: 'fastly';
  serviceId?: string;
  apiKey?: string;
  
  // CDN-specific features
  edgeCaching?: {
    enabled?: boolean;
    ttl?: number;
    regions?: string[];
    purgeStrategy?: 'immediate' | 'scheduled' | 'lazy';
    surrogateCacheControl?: string;
  };
  progressiveLoading?: {
    enabled?: boolean;
    priorityLevels?: number;
    criticalResources?: string[];
  };
  bandwidthOptimization?: {
    adaptive?: boolean;
    lowBandwidthThreshold?: number;
    lowBandwidthStrategy?: 'reduce-quality' | 'simplify' | 'text-only';
    imageOptimization?: boolean;
  };
  accessControl?: {
    enabled?: boolean;
    rules?: Array<{
      pattern: string;
      role: string;
      permission: 'read' | 'write' | 'delete' | 'admin';
    }>;
    defaultPermission?: 'allow' | 'deny';
    vclRules?: string[];
  };
  multiRegion?: {
    enabled?: boolean;
    writeRegion?: string;
    readRegions?: string[];
    consistencyModel?: 'strong' | 'eventual' | 'session';
  };
  redundancy?: {
    enabled?: boolean;
    strategy?: 'multi-region' | 'multi-provider' | 'backup';
    backupInterval?: number;
  };
  
  // Universal features
  options?: CDNStorageOptions;
};

// StackPath CDN Configuration
export type StackPathStorageConfig = {
  provider: 'stackpath';
  siteId?: string;
  credentials?: Record<string, any>;
  
  // CDN-specific features
  edgeCaching?: {
    enabled?: boolean;
    ttl?: number;
    regions?: string[];
    purgeStrategy?: 'immediate' | 'scheduled' | 'lazy';
  };
  progressiveLoading?: {
    enabled?: boolean;
    priorityLevels?: number;
    criticalResources?: string[];
  };
  bandwidthOptimization?: {
    adaptive?: boolean;
    lowBandwidthThreshold?: number;
    lowBandwidthStrategy?: 'reduce-quality' | 'simplify' | 'text-only';
  };
  accessControl?: {
    enabled?: boolean;
    rules?: Array<{
      pattern: string;
      role: string;
      permission: 'read' | 'write' | 'delete' | 'admin';
    }>;
    defaultPermission?: 'allow' | 'deny';
  };
  multiRegion?: {
    enabled?: boolean;
    writeRegion?: string;
    readRegions?: string[];
    consistencyModel?: 'strong' | 'eventual' | 'session';
  };
  redundancy?: {
    enabled?: boolean;
    strategy?: 'multi-region' | 'multi-provider' | 'backup';
    backupInterval?: number;
  };
  
  // Universal features
  options?: CDNStorageOptions;
};

// DataOrb CDN Configuration (your in-house solution)
export type DataorbCloudStorageConfig = {
  provider: 'dataorb';
  region?: string;
  bucket?: string;
  credentials?: Record<string, any>;
  
  // CDN-specific features
  edgeCaching?: {
    enabled?: boolean;
    ttl?: number;                   // Edge cache TTL
    regions?: string[];             // Regions to cache in
    purgeStrategy?: 'immediate' | 'scheduled' | 'lazy';  // How to purge cache
    staleWhileRevalidate?: number;  // Serve stale content while revalidating
    cacheTags?: string[];           // Tags for targeted cache invalidation
  };
  progressiveLoading?: {
    enabled?: boolean;
    priorityLevels?: number;        // Number of priority levels
    criticalResources?: string[];   // Critical resources to load first
    httpPush?: boolean;             // Use HTTP/2 Server Push
    preload?: string[];             // Resources to preload
  };
  bandwidthOptimization?: {
    adaptive?: boolean;             // Adapt to network conditions
    lowBandwidthThreshold?: number; // Threshold for low bandwidth
    lowBandwidthStrategy?: 'reduce-quality' | 'simplify' | 'text-only';  // Strategy for low bandwidth
    imageOptimization?: {
      enabled?: boolean;
      formats?: string[];           // Supported formats
      sizes?: number[];             // Responsive image sizes
    };
    responsiveCss?: boolean;        // Generate responsive CSS
  };
  accessControl?: {
    enabled?: boolean;
    rules?: Array<{                 // Access control rules
      pattern: string;
      role: string;
      permission: 'read' | 'write' | 'delete' | 'admin';
    }>;
    defaultPermission?: 'allow' | 'deny';  // Default permission
    geoRestrictions?: {
      allow?: string[];             // Allowed countries
      deny?: string[];              // Denied countries
    };
    rateLimiting?: {
      enabled?: boolean;
      requestsPerMinute?: number;   // Max requests per minute
      burstSize?: number;           // Burst allowance
    };
  };
  multiRegion?: {
    enabled?: boolean;
    writeRegion?: string;           // Primary write region
    readRegions?: string[];         // Read regions
    consistencyModel?: 'strong' | 'eventual' | 'session';  // Consistency model
    loadBalancing?: 'round-robin' | 'geo' | 'latency';  // Load balancing strategy
  };
  redundancy?: {
    enabled?: boolean;
    strategy?: 'multi-region' | 'multi-provider' | 'backup';  // Redundancy strategy
    backupInterval?: number;        // Backup interval
    failoverConfig?: {
      healthCheckPath?: string;     // Path for health checks
      healthCheckInterval?: number; // Health check interval
      failbackDelay?: number;       // Delay before failback
    };
  };
  
  // Universal features
  options?: CDNStorageOptions;
};