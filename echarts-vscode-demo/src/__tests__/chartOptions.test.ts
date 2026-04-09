import { describe, it, expect } from 'vitest';
import { getBarChartOption, getLineChartOption, getPieChartOption } from '../charts/chartOptions';

describe('Chart Options', () => {
  describe('getBarChartOption', () => {
    it('should return valid bar chart option for dark theme', () => {
      const option = getBarChartOption('dark') as Record<string, unknown>;
      
      expect(option).toHaveProperty('tooltip');
      expect(option).toHaveProperty('xAxis');
      expect(option).toHaveProperty('yAxis');
      expect(option).toHaveProperty('series');
    });

    it('should return valid bar chart option for light theme', () => {
      const option = getBarChartOption('light') as Record<string, unknown>;
      
      expect(option).toHaveProperty('tooltip');
      expect(option).toHaveProperty('series');
    });
  });

  describe('getLineChartOption', () => {
    it('should return valid line chart option', () => {
      const option = getLineChartOption('dark') as Record<string, unknown>;
      
      expect(option).toHaveProperty('tooltip');
      expect(option).toHaveProperty('series');
      
      const series = option.series as Array<{ type: string }>;
      expect(series[0].type).toBe('line');
    });
  });

  describe('getPieChartOption', () => {
    it('should return valid pie chart option', () => {
      const option = getPieChartOption('dark') as Record<string, unknown>;
      
      expect(option).toHaveProperty('tooltip');
      expect(option).toHaveProperty('legend');
      expect(option).toHaveProperty('series');
      
      const series = option.series as Array<{ type: string; data: unknown[] }>;
      expect(series[0].type).toBe('pie');
      expect(series[0].data.length).toBeGreaterThan(0);
    });
  });
});
