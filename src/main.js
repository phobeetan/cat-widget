const { app, BrowserWindow } = require('electron')
const path = require('path')

function createWindow () {
  const win = new BrowserWindow({
    width: 400,
    height: 300,
    webPreferences: {
      nodeIntegration: true,  
      contextIsolation: false
    }
  })

  win.loadFile(path.join(__dirname,'index.html'))
  win.webContents.openDevTools() 
}

app.whenReady().then(createWindow)