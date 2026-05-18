import { contextBridge, ipcRenderer } from 'electron';
import { IPC_FLASK } from './flask.js';

/** Thin bridge: UI calls get/post → Electron main → Flask HTTP */
const api = {
  get: <T>(path: string) => ipcRenderer.invoke(IPC_FLASK, 'GET', path) as Promise<T>,
  post: <T>(path: string, body?: unknown) =>
    ipcRenderer.invoke(IPC_FLASK, 'POST', path, body) as Promise<T>,
};

contextBridge.exposeInMainWorld('api', api);
