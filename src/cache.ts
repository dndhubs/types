// Define utility types to omit specific methods from native Cache and CacheStorage
type OmitCacheMethods = Omit<Cache, 'keys' | 'delete' | 'match' | 'matchAll'>; // Omit matchAll too as we're providing a custom one
type OmitCacheStorageMethods = Omit<CacheStorage, 'keys' | 'delete' | 'match'>;

export type CacheEntry<T> = {
  value: T;
  version?: string
  ttl?: number;
  timestamp?: number;
  lastAccessed?: number;
  accessCount?: number;
  size?: number;
  priority:number;
};

export type CacheApiProps = OmitCacheMethods & OmitCacheStorageMethods & {
  // --- Methods from CacheStorage API (or similar functionality) ---

  /**
   * Checks if a `Cache` object matching the `cacheName` exists.
   * @param cacheName The name of the cache to check for.
   * @returns A Promise that resolves to `true` if the cache exists, `false` otherwise.
   * @api CacheStorage.has()
   */
  has: (cacheName: string) => Promise<boolean>;

  /**
   * Opens a `Cache` object matching the `cacheName`.
   * @param cacheName The name of the cache to open.
   * @returns A Promise that resolves to the `Cache` object.
   * @api CacheStorage.open()
   */
  open: (cacheName: string) => Promise<Cache>; // Returns a native Cache object

  /**
   * Finds the `Cache` object matching the `cacheName` and deletes it.
   * @param cacheName The name of the cache to delete.
   * @returns A Promise that resolves to `true` if the cache was found and deleted, `false` otherwise.
   * @api CacheStorage.delete()
   */
  deleteCache(cacheName: string): Promise<boolean>;

  /**
   * Returns a Promise that will resolve with an array containing strings
   * corresponding to all of the named `Cache` objects tracked by the CacheStorage.
   * Use this method to iterate over a list of all the `Cache` objects.
   * @returns A Promise that resolves to an array of cache names.
   * @api CacheStorage.keys()
   */
  listCacheNames(): Promise<string[]>;

  // --- Methods from Cache API (or similar functionality, potentially operating on a default cache
  // or a specified cache via MultiCacheQueryOptions) ---

  /**
   * Adds a `Request` object and its `Response` to the targeted `Cache` object.
   * @param request The request to add.
   * @returns A Promise that resolves when the operation is complete.
   * @api Cache.add()
   */
  add: (request: RequestInfo | URL) => Promise<void>;

  /**
   * Adds an array of `Request` objects and their `Response`s to the targeted `Cache` object.
   * @param requests An array or iterable of requests to add.
   * @returns A Promise that resolves when all operations are complete.
   * @api Cache.addAll()
   */
  addAll: {
    (requests: RequestInfo[]): Promise<void>;
    (requests: Iterable<RequestInfo>): Promise<void>;
  };

  /**
   * Puts a `Request` object and its `Response` into the targeted `Cache` object.
   * This overwrites any existing entry for the same request.
   * @param request The request to put.
   * @param response The response to associate with the request.
   * @returns A Promise that resolves when the operation is complete.
   * @api Cache.put()
   */
  put: (request: RequestInfo | URL, response: Response) => Promise<void>;

  /**
   * Checks if a given `Request` is a key in any of the `Cache` objects that the
   * `CacheStorage` object tracks (or a specific cache if `options.cacheName` is provided),
   * and returns a Promise that resolves to that match.
   * @param request The request to match.
   * @param options Optional `MultiCacheQueryOptions` to control matching behavior and target a specific cache.
   * @returns A Promise that resolves to the response associated with the first matching request, or undefined if no match is found.
   * @api Cache.match() or CacheStorage.match()
   */
  match: (request: RequestInfo | URL, options?: MultiCacheQueryOptions) => Promise<Response | undefined>;

  /**
   * Finds the `Cache` entry whose key is the request, returning a Promise that resolves to true
   * if a matching `Cache` entry is found and deleted from the targeted cache.
   * @param request The request to delete.
   * @param options Optional `MultiCacheQueryOptions` to control matching behavior and target a specific cache.
   * @returns A Promise that resolves to `true` if a matching entry was found and deleted, `false` otherwise.
   * @api Cache.delete()
   */
  deleteEntry(request: RequestInfo | URL, options?: MultiCacheQueryOptions): Promise<boolean>;

  /**
   * Returns a Promise that resolves to an array of `Request` objects corresponding to the
   * keys in the targeted `Cache` object.
   * @param request Optional request to filter keys (e.g., only keys matching a URL prefix).
   * @param options Optional `MultiCacheQueryOptions` to control matching behavior and target a specific cache.
   * @returns A Promise that resolves to an array of `Request` objects.
   * @api Cache.keys()
   */
  keys(request?: RequestInfo | URL, options?: MultiCacheQueryOptions): Promise<ReadonlyArray<Request>>;

  /**
   * Returns a Promise that resolves to an array of all matching responses in the targeted `Cache` object.
   * @param request Optional request to filter responses.
   * @param options Optional `CacheQueryOptions` to control matching behavior.
   * @returns A Promise that resolves to an array of `Response` objects.
   * @api Cache.matchAll()
   */
  matchAll: (request?: RequestInfo | URL, options?: CacheQueryOptions) => Promise<ReadonlyArray<Response>>;

  // --- Adapter Maintainance Public Methods ---
  persistToStorage<T = any>(key: string, entry: CacheEntry<T>): Promise<void>;
  getSize(): Promise<number>;
  purgeExpired(): Promise<number>;
}

export type CacheQueryOptions = {
  ignoreSearch?: boolean;
  ignoreMethod?: boolean;
  ignoreVary?: boolean;
}

export type MultiCacheQueryOptions = CacheQueryOptions & {
  cacheName?: string; // Optional: if provided, targets a specific cache; otherwise, behaves like CacheStorage.match() across all caches.
}