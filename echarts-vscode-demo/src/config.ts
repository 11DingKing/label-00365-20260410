import * as vscode from 'vscode';

export type ChartType = 'bar' | 'line' | 'pie';

export interface ChartConfig {
  chartTypes: ChartType[];
  theme: 'dark' | 'light';
  refreshInterval: number;
}

const DEFAULT_CONFIG: ChartConfig = {
  chartTypes: ['bar', 'line', 'pie'],
  theme: 'dark',
  refreshInterval: 0,
};

export function getConfig(): ChartConfig {
  const config = vscode.workspace.getConfiguration('echartsDemo');
  
  return {
    chartTypes: config.get<ChartType[]>('chartTypes', DEFAULT_CONFIG.chartTypes),
    theme: config.get<'dark' | 'light'>('theme', DEFAULT_CONFIG.theme),
    refreshInterval: config.get<number>('refreshInterval', DEFAULT_CONFIG.refreshInterval),
  };
}

export function onConfigChange(callback: () => void): vscode.Disposable {
  return vscode.workspace.onDidChangeConfiguration((e) => {
    if (e.affectsConfiguration('echartsDemo')) {
      callback();
    }
  });
}
