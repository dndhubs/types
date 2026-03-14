// --- Disk Drivers ---
export type LocalDiskDriverConfig = {
  devicePath: string;
  mountPoint?: string;
  filesystem?: string;
  readOnly?: boolean;
  options?: string[];
};

export type AWSEBSDriverConfig = {
  accessKeyId?: string;
  secretAccessKey?: string;
  region: string;
  volumeId: string;
  deviceName?: string;
  deleteOnTermination?: boolean;
  iops?: number;
  volumeType?: 'standard' | 'io1' | 'io2' | 'gp2' | 'gp3' | 'sc1' | 'st1';
};

export type GCPPDDriverConfig = {
  projectId: string;
  zone: string;
  diskName: string;
  diskType?: string;
  sizeGb?: number;
  sourceSnapshot?: string;
  keyFilename?: string;
  credentials?: Record<string, any>;
};

export type AzureDiskDriverConfig = {
  resourceGroup: string;
  diskName: string;
  accountName?: string;
  accountKey?: string;
  location?: string;
  skuName?: string;
  diskSizeGb?: number;
  osType?: 'Windows' | 'Linux';
};

export type CephRBDDriverConfig = {
  monitors: string[];
  pool: string;
  image: string;
  user?: string;
  keyring?: string;
  clustername?: string;
  timeout?: number;
};

export type CinderDriverConfig = {
  authUrl: string;
  username: string;
  password: string;
  tenantId?: string;
  volumeId: string;
  region?: string;
  projectId?: string;
  availabilityZone?: string;
};