import type {
  WebapiDriverTaxonomy, FetchStrategyTaxonomy,
  SystemNamespaceTaxonomy, QuotaExceededStrategyTaxonomy,
  CacheEvictionStrategyTaxonomy
} from '@dndhub/taxonomy';

export type LocalStorageDriverConfig<K extends string = string, V = LocalStorageConfig> = {
  default?: LocalStorageConfig;
  currentPlatform?: LocalStorageConfig;
  themePreference?: LocalStorageConfig;
  layoutSettings?: LocalStorageConfig;
  uiState?: LocalStorageConfig;
  language?: LocalStorageConfig;
  lastVisitedRoutes?: LocalStorageConfig;
  featureFlags?: LocalStorageConfig;
  caseSensitivityPreference?: LocalStorageConfig;
  frameworkPreference?: LocalStorageConfig;
  transitionAnimations?: LocalStorageConfig;
  notificationPreferences?: LocalStorageConfig;
  menuDisplayPreferences?: LocalStorageConfig;
  showInNavPreference?: LocalStorageConfig;
  offlineModePreferences?: LocalStorageConfig;
  preloadingPreferences?: LocalStorageConfig;
  platformSpecificPreferences?: LocalStorageConfig;
  [key: string]: LocalStorageConfig | undefined;
} & Record<K, V>;

export type SessionStorageDriverConfig<K extends string = string, V = SessionStorageConfig> = {
  default?: SessionStorageConfig;
  temporaryState?: SessionStorageConfig;
  formValues?: SessionStorageConfig;
  wizard?: SessionStorageConfig;
  backButtonStack?: SessionStorageConfig;
  searchFilters?: SessionStorageConfig;
  eventHandlingStates?: SessionStorageConfig;
  validationStates?: SessionStorageConfig;
  currentRouteState?: SessionStorageConfig;
  routeTransitionState?: SessionStorageConfig;
  prefetchingStatus?: SessionStorageConfig;
  [key: string]: SessionStorageConfig | undefined;
} & Record<K, V>;

export type CookieStorageDriverConfig<K extends string = string, V = CookieStorageConfig> = {
  default?: CookieStorageConfig;
  authToken?: CookieStorageConfig;
  csrfToken?: CookieStorageConfig;
  userPrefs?: CookieStorageConfig;
  authRoles?: CookieStorageConfig;
  rateLimitStatus?: CookieStorageConfig;
  sessionId?: CookieStorageConfig;
  userConsent?: CookieStorageConfig;
  visitorId?: CookieStorageConfig;
  deviceId?: CookieStorageConfig;
  [key: string]: CookieStorageConfig | undefined;
} & Record<K, V>;

export type IndexedDBDriverConfig<K extends string = string, V = IndexedDBConfig> = {
  default?: IndexedDBConfig;
  [key: string]: IndexedDBConfig | undefined;
} & Record<K, V>;

export type CacheApiDriverConfig<K extends string = string, V = CacheApiConfig> = {
  default?: CacheApiConfig;
  [key: string]: CacheApiConfig | undefined;
} & Record<K, V>;

export type WebRTCDriverConfig<K extends string = string, V = WebRTCConfig> = {
  default?: WebRTCConfig;
  [key: string]: WebRTCConfig | undefined;
} & Record<K, V>;

