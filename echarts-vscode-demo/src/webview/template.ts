import { Uri } from "vscode";
import { ChartConfig, ChartType } from "../config";
import { getStyles } from "../charts/styles";
import {
  getBarChartOption,
  getLineChartOption,
  getPieChartOption,
} from "../charts/chartOptions";

interface ChartInfo {
  id: string;
  title: string;
  color: string;
  fullWidth?: boolean;
}

const chartInfoMap: Record<ChartType, ChartInfo> = {
  bar: { id: "barChart", title: "月度销售数据", color: "#22d3ee" },
  pie: { id: "pieChart", title: "浏览器市场占比", color: "#a78bfa" },
  line: {
    id: "lineChart",
    title: "访问量趋势",
    color: "#34d399",
    fullWidth: true,
  },
};

// 固定渲染顺序：bar, pie 在一排，line 全宽在下面
const chartOrder: ChartType[] = ["bar", "pie", "line"];

function getChartOptionFn(
  type: ChartType,
): (theme: "dark" | "light") => object {
  const map = {
    bar: getBarChartOption,
    line: getLineChartOption,
    pie: getPieChartOption,
  };
  return map[type];
}

export function getWebviewContent(
  config: ChartConfig,
  echartsUri: Uri,
): string {
  const { chartTypes, theme } = config;
  const styles = getStyles(theme);

  // 按固定顺序渲染，确保 bar 和 pie 在同一排
  const orderedTypes = chartOrder.filter((type) => chartTypes.includes(type));

  const chartCards = orderedTypes
    .map((type) => {
      const info = chartInfoMap[type];
      const fullWidthClass = info.fullWidth ? " full-width" : "";
      return `
      <div class="card${fullWidthClass}">
        <h3 class="card-title">
          <span class="dot" style="background:${info.color}"></span>${info.title}
        </h3>
        <div id="${info.id}" class="chart"></div>
      </div>
    `;
    })
    .join("");

  const chartInitScripts = orderedTypes
    .map((type) => {
      const info = chartInfoMap[type];
      const option = JSON.stringify(getChartOptionFn(type)(theme));
      return `
      try {
        const ${type}Chart = echarts.init(document.getElementById('${info.id}'));
        ${type}Chart.setOption(${option});
        charts.push(${type}Chart);
      } catch (e) {
        console.error('Failed to init ${type} chart:', e);
        document.getElementById('${info.id}').innerHTML = '<div class="error">图表加载失败</div>';
      }
    `;
    })
    .join("\n");

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>ECharts Demo</title>
  <script src="${echartsUri}"></script>
  <style>${styles}</style>
</head>
<body>
  <div class="dashboard">
    <div class="header">
      <h1>数据可视化面板</h1>
      <p>ECharts Demo - 现代风格图表展示</p>
    </div>
    <div class="grid">
      ${chartCards}
    </div>
  </div>
  <script>
    const charts = [];
    const chartOptions = {};
    
    try {
      ${chartInitScripts}
      
      window.addEventListener('resize', () => {
        charts.forEach(chart => chart.resize());
      });

      window.addEventListener('message', (event) => {
        const message = event.data;
        if (message.command === 'refresh') {
          console.log('Received refresh command, re-rendering charts');
          charts.forEach(chart => {
            chart.resize();
            chart.setOption(chart.getOption(), true);
          });
        }
      });
    } catch (e) {
      console.error('Chart initialization failed:', e);
    }
  </script>
</body>
</html>`;
}
