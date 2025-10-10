const { app, BrowserWindow } = require('electron')
const path = require('path')

function createWindow () {
  const win = new BrowserWindow({
    width: 500,
    height: 500,
    resizable: false,
    fullscreenable: false,
    maximizable: false,
    webPreferences: {
      nodeIntegration: true,  
      contextIsolation: false
    }
  })

  win.loadFile(path.join(__dirname,'index.html'))
  
}

app.whenReady().then(createWindow)