// --- Memory Drivers ---
export type MapDriverConfig = {
  initialCapacity?: number;
};

export type FIFODriverConfig = {
  maxSize?: number;
  overflow?: 'error' | 'evict';
};

export type LIFODriverConfig = {
  maxSize?: number;
  overflow?: 'error' | 'evict';
};

export type RingDriverConfig = {
  capacity: number;
  overwrite?: boolean;
};

export type LRUDriverConfig = {
  maxSize: number;
  maxAge?: number;
  updateAgeOnGet?: boolean;
};

export type LFUDriverConfig = {
  maxSize: number;
  countMatrix?: number;
};

export type TTLDriverConfig = {
  ttl: number;
  checkInterval?: number;
};

export type TLRUDriverConfig = {
  maxSize: number;
  maxAge: number;
};

export type NodeCacheDriverConfig = {
  stdTTL?: number;
  checkperiod?: number;
  useClones?: boolean;
  deleteOnExpire?: boolean;
};

export type ARCDriverConfig = {
  maxSize: number;
  p?: number; // LRU portion vs LFU portion
};

export type ClockDriverConfig = {
  maxSize: number;
  scanSize?: number;
};

export type TwoQDriverConfig = {
  maxSize: number;
  inSize?: number;
  outSize?: number;
};

export type WeigherDriverConfig = {
  maxWeight: number;
  weigher: (key: any, value: any) => number;
};

export type TimeWheelDriverConfig = {
  tickMs: number;
  wheelSize?: number;
  maxTimerMs?: number;
};