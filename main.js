const { app, BrowserWindow } = require('electron');
const path = require('path');
const fs = require('fs');

let win;
const configPath = path.join(app.getPath('userData'), 'window-position.json');

function createWindow() {

  let position = { width: 650, height: 350 };

  if (fs.existsSync(configPath)) {
    position = JSON.parse(fs.readFileSync(configPath));
  }

  win = new BrowserWindow({
    width: position.width,
    height: position.height,
    x: position.x,
    y: position.y,
    frame: false,
    transparent: true,
    resizable: false,
    skipTaskbar: true,
    focusable: false,   // 🔥 CLAVE IMPORTANTE
    icon: path.join(__dirname, 'icon.ico'),
    webPreferences: {
      nodeIntegration: false
    }
  });

  win.loadFile('index.html');

  // Guardar posición
  win.on('close', () => {
    const bounds = win.getBounds();
    fs.writeFileSync(configPath, JSON.stringify(bounds));
  });

  // Iniciar con Windows
  app.setLoginItemSettings({
    openAtLogin: true
  });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  app.quit();
});