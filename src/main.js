// Main application entry point
const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const Store = require('electron-store');

// Initialize the store for application settings
const store = new Store();

// Create the main window
function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      enableRemoteModule: true
    },
    frame: false, // Remove default window frame for custom styling
    transparent: true, // Make window transparent
    backgroundColor: '#00000000', // Transparent background
    alwaysOnTop: true // Keep window on top
  });

  // Load the index.html file
  mainWindow.loadFile('index.html');

  // Open DevTools in development mode
  if (process.env.NODE_ENV === 'development') {
    mainWindow.webContents.openDevTools();
  }
}

// Initialize application
app.whenReady().then(createWindow);

// Quit when all windows are closed
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

// IPC handlers for communication between renderer and main process
ipcMain.handle('get-notes', async () => {
  return store.get('notes', []);
});

ipcMain.handle('save-notes', async (event, notes) => {
  store.set('notes', notes);
  return true;
});

ipcMain.handle('get-settings', async () => {
  return store.get('settings', {
    theme: 'light',
    fontSize: 14,
    showGrid: false
  });
});

ipcMain.handle('save-settings', async (event, settings) => {
  store.set('settings', settings);
  return true;
});