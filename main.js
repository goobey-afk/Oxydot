const { app, BrowserWindow, protocol } = require('electron');
const path = require('path');

// 1. Register the Custom Protocol (The "Roblox" way)
if (process.defaultApp) {
  if (process.argv.length >= 2) {
    app.setAsDefaultProtocolClient('forest-world', process.execPath, [path.resolve(process.argv[1])]);
  }
} else {
  app.setAsDefaultProtocolClient('forest-world');
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 720,
    icon: path.join(__dirname, 'icon.png'), // Add an icon.png to your folder
    webPreferences: {
      nodeIntegration: false, // Security best practice
      contextIsolation: true
    }
  });

  // Load your game! 
  // If running locally: win.loadFile('index.html');
  // If your server is live: win.loadURL('http://localhost:3000');
  win.loadFile('index.html'); 

  // Remove the top menu bar for a "Game" feel
  win.setMenuBarVisibility(false);
}

app.whenReady().then(createWindow);

// Handle protocol launch while app is already running
app.on('second-instance', (event, commandLine) => {
  const url = commandLine.pop();
  console.log("Launched via link:", url);
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 720,
    webPreferences: {
      nodeIntegration: true,    // Required if you use 'require' in index.html
      contextIsolation: false,  // Set to false ONLY if you aren't using a preload script
      webSecurity: false        // Allows connecting to your local socket server
    }
  });

  // If server is running on localhost:3000
  win.loadURL('http://localhost:3000'); 
  
  win.setMenuBarVisibility(false);
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
