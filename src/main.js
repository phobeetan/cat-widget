const { app, BrowserWindow } = require('electron')
const path = require('path')

function createWindow () {
  const win = new BrowserWindow({
    width: 500,
    height: 500,
    webPreferences: {
      nodeIntegration: true,  
      contextIsolation: false
    }
  })

  win.loadFile(path.join(__dirname,'index.html'))
  win.webContents.openDevTools() 
}

app.whenReady().then(createWindow)