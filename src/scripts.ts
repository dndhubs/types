// l1/scripts
// Main exports for all types - NO DEPENDENCIES
import type {
  EvictionReasonTaxonomy,
  DataGranularityTaxonomy,
  EvictionGranularityTaxonomy,
  ResourceTaxonomy,
  EvictionPolicyTaxonomy,
  EvictionStrategyTaxonomy
} from '@dndhub/taxonomy';

export interface StorageCapability {
  readonly sync: boolean;
  readonly async: boolean;
  readonly maxSize: number;
  readonly maxMetadataSize: number;
  readonly permittedStrategies: ReadonlySet<EvictionStrategyTaxonomy>;
  readonly permittedPolicies: ReadonlySet<EvictionPolicyTaxonomy>;
  readonly supportedEvictionReasons: ReadonlySet<EvictionReasonTaxonomy>;
  readonly defaultStrategy: EvictionStrategyTaxonomy;
  readonly persistence: boolean;
  readonly quotaMonitoring: boolean;
  readonly dataGranularity: DataGranularityTaxonomy;
  readonly evictionGranularity: EvictionGranularityTaxonomy;
  readonly recommendedResources?: ReadonlySet<ResourceTaxonomy>;
  readonly managedEviction?: boolean;
  readonly premiumFeatures: string[];
  // New: Performance characteristics based on real-world measurements
  readonly performance?: {
    readonly readLatency?: string;  // e.g., "1ms", "10ms", "100ms"
    readonly writeLatency?: string;
    readonly throughput?: string;   // e.g., "1GB/s", "100MB/s"
    readonly iops?: number;         // IO operations per second
  };
}