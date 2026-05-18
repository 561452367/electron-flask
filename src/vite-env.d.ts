/// <reference types="vite/client" />

interface FlaskAPI {
  get<T>(path: string): Promise<T>;
  post<T>(path: string, body?: unknown): Promise<T>;
}

declare global {
  interface Window {
    api: FlaskAPI;
  }
}

export {};
