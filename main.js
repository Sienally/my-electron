// main.js —— Electron 主进程文件

// 从 electron 模块中导入 app（控制应用生命周期） 和 BrowserWindow（创建窗口）
const { app, BrowserWindow } = require('electron');

// Node.js 内置模块，用于拼接文件路径
const path = require('path');





// 创建一个函数，用于生成主窗口
function createWindow() {
  // 创建一个新窗口实例
  const win = new BrowserWindow({
    width: 800,          // 窗口宽度（像素）
    height: 600,         // 窗口高度（像素）
    resizable: true,     // 是否允许用户拖动调整窗口大小（默认 true）
    title: "我的测试",  // 窗口标题，会显示在标题栏
    icon: "./91c1b0a815adea80fefe8a214ae1b73b.png",
    webPreferences: {    
      // 网页运行相关配置
      contextIsolation: true,  // 启用上下文隔离（安全推荐）
      nodeIntegration: false,  // 禁止直接在网页中使用 Node.js
    }
  });

  // 加载本地的 index.html 文件到窗口中
  // path.join(__dirname, 'index.html') 会返回当前目录下的 index.html 路径
  win.loadFile(path.join(__dirname, 'index.html'));

  // 打开开发者工具（可选，方便调试）
  // win.webContents.openDevTools();
}

// 当 Electron 初始化完成后，会触发 app 的 ready 事件
// app.whenReady() 返回一个 Promise，执行完后调用 createWindow()
app.whenReady().then(createWindow);

// 当所有窗口关闭时触发（仅在 macOS 外生效）
app.on('window-all-closed', () => {
  // process.platform 返回操作系统平台
  // macOS 的平台值是 'darwin'，在 macOS 上一般保留程序常驻
  if (process.platform !== 'darwin') {
    app.quit(); // 退出应用
  }
});

// macOS 特殊逻辑：点击 Dock 图标时重新创建窗口
app.on('activate', () => {
  // 如果当前没有打开任何窗口，就重新创建一个
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});