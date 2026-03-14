/**
 * Provides valid indices for a constant array or tuple.
 * @remarks
 * Enforces type-safety for index access in DNDHUBS constants, for UI and API validation in Trakfox and HealthOrb DHIS2.
 * @template Element - The array or tuple type.
 * @example
 * ```typescript
 * const weekdays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const;
 * type Weekday = ArrayIndices<typeof weekdays>;
 * ```
 * @see ./array-iterable/array-values
 * @category Array
 */
export type ArrayIndices<Element extends readonly unknown[]> =
  Exclude<Partial<Element>['length'], Element['length']>;