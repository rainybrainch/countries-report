// 25か国の経済データ（スプレッドシート 2026-06-22 版）
const countriesData = [
  { name: '日本', flag: '🇯🇵', gdp: 0.6, inflation: 1.5, unemployment: 2.5, debt: 130.1 },
  { name: 'アメリカ', flag: '🇺🇸', gdp: 2.1, inflation: 3.2, unemployment: 3.9, debt: 101 },
  { name: 'インド', flag: '🇮🇳', gdp: 7.6, inflation: 5.0, unemployment: 3.2, debt: 84.0 },
  { name: '中国', flag: '🇨🇳', gdp: 5.0, inflation: 0.5, unemployment: 5.1, debt: 77.0 },
  { name: 'ドイツ', flag: '🇩🇪', gdp: 0.2, inflation: 2.6, unemployment: 6.3, debt: 60.0 },
  { name: 'イギリス', flag: '🇬🇧', gdp: 1.4, inflation: 2.8, unemployment: 5.0, debt: 95.1 },
  { name: 'フランス', flag: '🇫🇷', gdp: 0.8, inflation: 2.4, unemployment: 7.3, debt: 95.0 },
  { name: 'ブラジル', flag: '🇧🇷', gdp: 2.3, inflation: 10.5, unemployment: 6.1, debt: 78.0 },
  { name: 'インドネシア', flag: '🇮🇩', gdp: 5.1, inflation: 2.5, unemployment: 5.2, debt: 35.0 },
  { name: 'メキシコ', flag: '🇲🇽', gdp: 1.2, inflation: 3.8, unemployment: 4.0, debt: 45.0 },
  { name: 'カナダ', flag: '🇨🇦', gdp: 1.5, inflation: 2.4, unemployment: 5.9, debt: 75.0 },
  { name: 'オーストラリア', flag: '🇦🇺', gdp: 0.3, inflation: 4.1, unemployment: 3.8, debt: 45.0 },
  { name: '韓国', flag: '🇰🇷', gdp: 1.0, inflation: 2.3, unemployment: 3.6, debt: 55.0 },
  { name: 'シンガポール', flag: '🇸🇬', gdp: 2.5, inflation: 2.6, unemployment: 2.0, debt: 112.0 },
  { name: 'ロシア', flag: '🇷🇺', gdp: -0.2, inflation: 14.3, unemployment: 2.1, debt: 20.0 },
  { name: 'フィリピン', flag: '🇵🇭', gdp: 4.4, inflation: 3.3, unemployment: 4.6, debt: 62.0 },
  { name: 'トルコ', flag: '🇹🇷', gdp: 3.6, inflation: 5.0, unemployment: 4.5, debt: 32.0 },
  { name: 'サウジアラビア', flag: '🇸🇦', gdp: 4.5, inflation: 2.2, unemployment: 7.2, debt: 30.0 },
  { name: '南アフリカ', flag: '🇿🇦', gdp: 1.1, inflation: 3.2, unemployment: 28.7, debt: 68.0 },
  { name: 'イタリア', flag: '🇮🇹', gdp: 0.7, inflation: 1.8, unemployment: 7.2, debt: 144.0 },
  { name: 'スペイン', flag: '🇪🇸', gdp: 2.5, inflation: 2.4, unemployment: 11.4, debt: 108.0 },
  { name: 'オランダ', flag: '🇳🇱', gdp: 0.5, inflation: 2.2, unemployment: 3.8, debt: 53.0 },
  { name: 'スイス', flag: '🇨🇭', gdp: 0.8, inflation: 1.3, unemployment: 2.4, debt: 42.0 },
  { name: 'スウェーデン', flag: '🇸🇪', gdp: 0.9, inflation: 3.1, unemployment: 7.2, debt: 32.0 },
  { name: 'ノルウェー', flag: '🇳🇴', gdp: 0.5, inflation: 2.6, unemployment: 4.1, debt: 35.0 },
];

const metricLabels = {
  gdp: 'GDP成長率 (%)',
  inflation: 'インフレ率 (%)',
  unemployment: '失業率 (%)',
  debt: '債務/GDP比 (%)',
};

const metricTitles = {
  gdp: '📊 GDP成長率 (2025年)',
  inflation: '💹 インフレ率',
  unemployment: '💼 失業率',
  debt: '📉 債務/GDP比率',
};
