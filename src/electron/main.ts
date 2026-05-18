import { app, BrowserWindow } from 'electron';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ensureFlask, registerFlaskIpc, stopFlask } from './flask.js';
import { isDev } from './util.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.whenReady().then(async () => {
  registerFlaskIpc();
  try {
    await ensureFlask();
  } catch (e) {
    console.error(e);
  }

  const win = new BrowserWindow({
    width: 960,
    height: 720,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  if (isDev()) {
    await win.loadURL('http://localhost:5173');
  } else {
    await win.loadFile(path.join(app.getAppPath(), 'dist-react/index.html'));
  }
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('before-quit', stopFlask);
