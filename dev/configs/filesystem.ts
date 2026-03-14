// --- Filesystem Drivers ---
export type LocalFSDriverConfig = {
  basePath: string;
  encoding?: BufferEncoding;
  flags?: string;
  mode?: number;
  recursive?: boolean;
  followSymlinks?: boolean;
};

export type NFSDriverConfig = {
  host: string;
  share: string;
  mountPoint?: string;
  uid?: number;
  gid?: number;
  fileMode?: number;
  dirMode?: number;
};

export type SMBDriverConfig = {
  host: string;
  share: string;
  domain?: string;
  username?: string;
  password?: string;
  port?: number;
  encryption?: boolean;
};

export type WebDAVDriverConfig = {
  url: string;
  username?: string;
  password?: string;
  authType?: 'basic' | 'digest' | 'token';
  token?: string;
  ssl?: boolean;
};

export type SFTPDriverConfig = {
  host: string;
  port?: number;
  username: string;
  password?: string;
  privateKey?: string;
  passphrase?: string;
  basePath?: string;
  keepaliveInterval?: number;
};

export type FTPDriverConfig = {
  host: string;
  port?: number;
  username?: string;
  password?: string;
  secure?: boolean;
  passive?: boolean;
  basePath?: string;
  keepalive?: number;
};

export type FUSEDriverConfig = {
  mountPath: string;
  options?: Record<string, any>;
  defaultPermissions?: number;
  backend?: any;
};