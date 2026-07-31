/**
 * @file src/core/types/common.ts
 * @description Core Domain Types, Enums, and Result Wrappers for Clean Architecture
 */

export type Result<T, E = Error> =
  | { success: true; data: T }
  | { success: false; error: E };

export interface ApiResponse<T> {
  data: T | null;
  message: string;
  status: number;
  timestamp: string;
}

export type ThemeMode = 'light' | 'dark' | 'system';

export interface UserSession {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'developer';
  avatarUrl?: string;
}

export interface ModuleMetadata {
  id: string;
  name: string;
  description: string;
  icon: string;
  route: string;
  status: 'active' | 'beta' | 'planned';
  version: string;
}

export interface SystemHealth {
  status: 'operational' | 'degraded' | 'maintenance';
  uptimeSeconds: number;
  environment: string;
  apiVersion: string;
  latencyMs: number;
}
