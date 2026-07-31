/**
 * @file src/infrastructure/api/client.ts
 * @description HTTP Infrastructure Client featuring resilience, timeout, and type safety.
 */

import { Result } from '../../core/types/common';

export interface RequestOptions extends RequestInit {
  timeoutMs?: number;
  retries?: number;
}

export class HttpClient {
  private baseUrl: string;

  constructor(baseUrl: string = '') {
    this.baseUrl = baseUrl;
  }

  public async request<T>(
    endpoint: string,
    options: RequestOptions = {}
  ): Promise<Result<T>> {
    const { timeoutMs = 10000, retries = 2, ...fetchOptions } = options;
    const url = `${this.baseUrl}${endpoint}`;

    let attempt = 0;
    let lastError: Error = new Error('Unknown HTTP Error');

    while (attempt <= retries) {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

      try {
        const response = await fetch(url, {
          ...fetchOptions,
          signal: controller.signal,
          headers: {
            'Content-Type': 'application/json',
            ...fetchOptions.headers,
          },
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
          const errorText = await response.text().catch(() => 'No response body');
          throw new Error(`HTTP ${response.status}: ${errorText || response.statusText}`);
        }

        const data: T = await response.json();
        return { success: true, data };
      } catch (err: any) {
        clearTimeout(timeoutId);
        lastError = err?.name === 'AbortError'
          ? new Error(`Request timeout after ${timeoutMs}ms`)
          : (err instanceof Error ? err : new Error(String(err)));

        attempt++;
        if (attempt <= retries) {
          // Exponential backoff
          await new Promise((res) => setTimeout(res, Math.pow(2, attempt) * 200));
        }
      }
    }

    return { success: false, error: lastError };
  }

  public async get<T>(endpoint: string, options?: RequestOptions): Promise<Result<T>> {
    return this.request<T>(endpoint, { ...options, method: 'GET' });
  }

  public async post<T>(endpoint: string, body?: unknown, options?: RequestOptions): Promise<Result<T>> {
    return this.request<T>(endpoint, {
      ...options,
      method: 'POST',
      body: body ? JSON.stringify(body) : undefined,
    });
  }
}

export const httpClient = new HttpClient();
