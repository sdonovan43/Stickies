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

ipcMain.handle('get-new-note-position', async (event, notes) => {
  // Calculate offset position for new note
  let newX = 100;
  let newY = 100;
  
  if (notes.length > 0) {
    // Get the last note's position
    const lastNote = notes[notes.length - 1];
    
    // Calculate offset - 20px spacing between notes
    newX = lastNote.position.x + 20;
    newY = lastNote.position.y + 20;
    
    // Ensure we don't go off-screen
    const { screen } = require('electron');
    const primaryDisplay = screen.getPrimaryDisplay();
    const { width, height } = primaryDisplay.size;
    
    // If the new position would go off-screen, reset to starting position
    if (newX > width - 200 || newY > height - 200) {
      newX = 100;
      newY = 100;
    }
  }
  
  return { x: newX, y: newY };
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