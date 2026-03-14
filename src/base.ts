import type {Nid} from './ast.js';

export type EntityId = string | number;
export type ISODateTime = string; // ISO 8601 format
export type JSONValue = string | number | boolean | null | JSONObject | JSONArray;
export interface JSONObject { [key: string]: JSONValue }
export interface JSONArray extends Array<JSONValue> {}

export interface BaseEntity {
  id: EntityId;
  nid: Nid;
  uid?: string;
  uuid?: string; // Universal unique identifier
  createdAt: ISODateTime;
  updatedAt: ISODateTime;
  createdBy?: Nid;
  updatedBy?: Nid;
  deletedAt?: ISODateTime;
  version?: number;
  metadata?: Record<string, JSONValue>;
}