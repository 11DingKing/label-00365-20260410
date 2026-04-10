import * as vscode from "vscode";
import { getConfig, onConfigChange } from "./config";
import { log, logError, showLog, dispose as disposeLogger } from "./logger";
import { getWebviewContent } from "./webview/template";

let currentPanel: vscode.WebviewPanel | undefined;
let extensionUri: vscode.Uri;

export function activate(context: vscode.ExtensionContext): void {
  log("ECharts Demo extension activated");
  extensionUri = context.extensionUri;

  try {
    // 注册显示图表命令
    const showChartCmd = vscode.commands.registerCommand(
      "echarts-demo.showChart",
      () => {
        try {
          log("Executing showChart command");
          showChartPanel(context);
        } catch (error) {
          logError("Failed to show chart panel", error);
          vscode.window.showErrorMessage("无法显示图表面板，请查看输出日志");
        }
      },
    );

    // 注册显示日志命令
    const showLogCmd = vscode.commands.registerCommand(
      "echarts-demo.showLog",
      () => {
        showLog();
      },
    );

    // 监听配置变化
    const configWatcher = onConfigChange(() => {
      log("Configuration changed");
      if (currentPanel) {
        try {
          updatePanelContent(context.extensionUri);
        } catch (error) {
          logError("Failed to update panel on config change", error);
        }
      }
    });

    context.subscriptions.push(showChartCmd, showLogCmd, configWatcher);
    log("Commands registered successfully");
  } catch (error) {
    logError("Failed to activate extension", error);
    throw error;
  }
}

function showChartPanel(context: vscode.ExtensionContext): void {
  if (currentPanel) {
    currentPanel.reveal(vscode.ViewColumn.One);
    log("Revealed existing panel");
    return;
  }

  currentPanel = vscode.window.createWebviewPanel(
    "echartsDemo",
    "ECharts Demo",
    vscode.ViewColumn.One,
    {
      enableScripts: true,
      retainContextWhenHidden: true,
      localResourceRoots: [
        vscode.Uri.joinPath(context.extensionUri, "node_modules"),
      ],
    },
  );

  currentPanel.onDidDispose(
    () => {
      log("Panel disposed");
      currentPanel = undefined;
    },
    null,
    context.subscriptions,
  );

  currentPanel.onDidChangeViewState(
    (e: vscode.WebviewPanelOnDidChangeViewStateEvent) => {
      if (e.webviewPanel.visible) {
        log("Webview became visible, sending refresh message");
        currentPanel?.webview.postMessage({ command: "refresh" });
      }
    },
    null,
    context.subscriptions,
  );

  updatePanelContent(context.extensionUri);
  log("Created new chart panel");
}

function updatePanelContent(extensionUri: vscode.Uri): void {
  if (!currentPanel) {
    return;
  }

  try {
    const config = getConfig();
    const echartsUri = currentPanel.webview.asWebviewUri(
      vscode.Uri.joinPath(
        extensionUri,
        "node_modules",
        "echarts",
        "dist",
        "echarts.min.js",
      ),
    );
    log(`Updating panel with config: ${JSON.stringify(config)}`);
    currentPanel.webview.html = getWebviewContent(config, echartsUri);
  } catch (error) {
    logError("Failed to update panel content", error);
    currentPanel.webview.html = getErrorHtml("加载图表失败，请检查配置");
  }
}

function getErrorHtml(message: string): string {
  return `<!DOCTYPE html>
<html>
<head>
  <style>
    body {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
      margin: 0;
      background: #0f172a;
      color: #ef4444;
      font-family: sans-serif;
    }
    .error-box {
      text-align: center;
      padding: 40px;
      background: rgba(239,68,68,0.1);
      border-radius: 12px;
      border: 1px solid #ef4444;
    }
  </style>
</head>
<body>
  <div class="error-box">
    <h2>⚠️ 错误</h2>
    <p>${message}</p>
  </div>
</body>
</html>`;
}

export function deactivate(): void {
  log("ECharts Demo extension deactivated");
  disposeLogger();
}
