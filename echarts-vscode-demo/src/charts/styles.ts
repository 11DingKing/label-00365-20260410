export const darkTheme = {
  textColor: '#e2e8f0',
  subTextColor: '#94a3b8',
  gridColor: '#334155',
  background: '#0f172a',
  cardBackground: '#1e293b',
  cardBorder: '#334155',
};

export const lightTheme = {
  textColor: '#1e293b',
  subTextColor: '#64748b',
  gridColor: '#e2e8f0',
  background: '#f8fafc',
  cardBackground: '#ffffff',
  cardBorder: '#e2e8f0',
};

export function getStyles(theme: 'dark' | 'light'): string {
  const t = theme === 'dark' ? darkTheme : lightTheme;
  
  return `
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 32px;
      background: ${t.background};
      min-height: 100vh;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }
    .dashboard { max-width: 1200px; margin: 0 auto; }
    .header { text-align: center; margin-bottom: 40px; }
    .header h1 {
      color: ${t.textColor};
      font-size: 32px;
      font-weight: 700;
      margin: 0 0 12px 0;
    }
    .header p { color: ${t.subTextColor}; margin: 0; font-size: 15px; }
    .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; }
    .card {
      background: ${t.cardBackground};
      border-radius: 16px;
      padding: 24px;
      border: 1px solid ${t.cardBorder};
      box-shadow: 0 4px 24px rgba(0,0,0,${theme === 'dark' ? '0.3' : '0.08'});
    }
    .card.full-width { grid-column: span 2; }
    .card-title {
      color: ${t.textColor};
      font-size: 18px;
      font-weight: 600;
      margin: 0 0 20px 0;
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .dot { width: 10px; height: 10px; border-radius: 50%; }
    .chart { width: 100%; height: 300px; }
    .error {
      color: #ef4444;
      padding: 20px;
      text-align: center;
      background: rgba(239,68,68,0.1);
      border-radius: 8px;
    }
  `;
}
