import { darkTheme, lightTheme } from './styles';

type Theme = typeof darkTheme;

function getTheme(themeName: 'dark' | 'light'): Theme {
  return themeName === 'dark' ? darkTheme : lightTheme;
}

export function getBarChartOption(themeName: 'dark' | 'light'): object {
  const t = getTheme(themeName);
  
  return {
    tooltip: {
      trigger: 'axis',
      backgroundColor: t.cardBackground,
      borderColor: t.cardBorder,
      textStyle: { color: t.textColor, fontSize: 13 },
      axisPointer: { type: 'shadow', shadowStyle: { color: 'rgba(34,211,238,0.1)' } }
    },
    grid: { left: 60, right: 24, top: 24, bottom: 48 },
    xAxis: {
      type: 'category',
      data: ['1月', '2月', '3月', '4月', '5月', '6月'],
      axisLine: { lineStyle: { color: t.gridColor } },
      axisLabel: { color: t.subTextColor, fontSize: 12 },
      axisTick: { show: false }
    },
    yAxis: {
      type: 'value',
      axisLine: { show: false },
      axisLabel: { color: t.subTextColor, fontSize: 12 },
      splitLine: { lineStyle: { color: t.gridColor, type: 'dashed' } }
    },
    series: [{
      type: 'bar',
      data: [120, 200, 150, 80, 70, 110],
      barWidth: 28,
      itemStyle: {
        borderRadius: [8, 8, 0, 0],
        color: {
          type: 'linear',
          x: 0, y: 0, x2: 0, y2: 1,
          colorStops: [
            { offset: 0, color: '#22d3ee' },
            { offset: 1, color: '#0891b2' }
          ]
        }
      }
    }]
  };
}

export function getLineChartOption(themeName: 'dark' | 'light'): object {
  const t = getTheme(themeName);
  
  return {
    tooltip: {
      trigger: 'axis',
      backgroundColor: t.cardBackground,
      borderColor: t.cardBorder,
      textStyle: { color: t.textColor, fontSize: 13 }
    },
    grid: { left: 60, right: 40, top: 24, bottom: 48 },
    xAxis: {
      type: 'category',
      data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
      axisLine: { lineStyle: { color: t.gridColor } },
      axisLabel: { color: t.subTextColor, fontSize: 12 },
      axisTick: { show: false }
    },
    yAxis: {
      type: 'value',
      axisLine: { show: false },
      axisLabel: { color: t.subTextColor, fontSize: 12 },
      splitLine: { lineStyle: { color: t.gridColor, type: 'dashed' } }
    },
    series: [{
      type: 'line',
      smooth: true,
      symbol: 'circle',
      symbolSize: 10,
      data: [820, 932, 901, 934, 1290, 1330, 1320],
      lineStyle: { color: '#34d399', width: 3 },
      itemStyle: { color: '#34d399', borderColor: t.cardBackground, borderWidth: 3 },
      areaStyle: {
        color: {
          type: 'linear',
          x: 0, y: 0, x2: 0, y2: 1,
          colorStops: [
            { offset: 0, color: 'rgba(52,211,153,0.35)' },
            { offset: 1, color: 'rgba(52,211,153,0.02)' }
          ]
        }
      }
    }]
  };
}

export function getPieChartOption(themeName: 'dark' | 'light'): object {
  const t = getTheme(themeName);
  
  return {
    tooltip: {
      trigger: 'item',
      backgroundColor: t.cardBackground,
      borderColor: t.cardBorder,
      textStyle: { color: t.textColor, fontSize: 13 },
      formatter: '{b}: {c} ({d}%)'
    },
    legend: {
      orient: 'vertical',
      left: 16,
      top: 'center',
      itemWidth: 12,
      itemHeight: 12,
      itemGap: 16,
      textStyle: { color: t.textColor, fontSize: 13 }
    },
    series: [{
      type: 'pie',
      radius: ['50%', '75%'],
      center: ['60%', '50%'],
      label: { show: false },
      emphasis: {
        scale: true,
        scaleSize: 8,
        label: { show: true, fontSize: 15, fontWeight: '600', color: t.textColor }
      },
      itemStyle: { borderColor: t.cardBackground, borderWidth: 3 },
      data: [
        { value: 1048, name: 'Chrome', itemStyle: { color: '#a78bfa' } },
        { value: 735, name: 'Firefox', itemStyle: { color: '#fb923c' } },
        { value: 580, name: 'Safari', itemStyle: { color: '#38bdf8' } },
        { value: 484, name: 'Edge', itemStyle: { color: '#f472b6' } },
        { value: 300, name: 'Other', itemStyle: { color: '#4ade80' } }
      ]
    }]
  };
}
