import type { BaseDriverConfig } from './index.js';

// --- Git Drivers ---
export type GitDriverConfig = BaseDriverConfig & {
  token: string;
  owner: string;
  repo: string;
  branch?: string;
  sshKey?: string;
}

export type GitHubDriverConfig = GitDriverConfig & {
  apiVersion?: string;
  enterprise?: boolean;
  baseUrl?: string;
};

export type GitLabDriverConfig = GitDriverConfig & {
  instanceUrl?: string;
  projectId?: number;
};

export type BitbucketDriverConfig = GitDriverConfig & {
  workspace?: string;
  apiUrl?: string;
  appPassword?: string;
};