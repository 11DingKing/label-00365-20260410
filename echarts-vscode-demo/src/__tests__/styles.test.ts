import { describe, it, expect } from 'vitest';
import { getStyles, darkTheme, lightTheme } from '../charts/styles';

describe('Styles', () => {
  describe('themes', () => {
    it('should have different backgrounds for dark and light themes', () => {
      expect(darkTheme.background).not.toBe(lightTheme.background);
    });

    it('should have all required theme properties', () => {
      const requiredProps = ['textColor', 'subTextColor', 'gridColor', 'background', 'cardBackground', 'cardBorder'];
      
      requiredProps.forEach(prop => {
        expect(darkTheme).toHaveProperty(prop);
        expect(lightTheme).toHaveProperty(prop);
      });
    });
  });

  describe('getStyles', () => {
    it('should return CSS string for dark theme', () => {
      const css = getStyles('dark');
      
      expect(css).toContain(darkTheme.background);
      expect(css).toContain('.dashboard');
      expect(css).toContain('.card');
    });

    it('should return CSS string for light theme', () => {
      const css = getStyles('light');
      
      expect(css).toContain(lightTheme.background);
    });

    it('should include error styles', () => {
      const css = getStyles('dark');
      
      expect(css).toContain('.error');
    });
  });
});
