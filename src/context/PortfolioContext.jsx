/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext } from 'react';
import { portfolioData } from '../data/defaultData';

/**
 * Portfolio content is static and lives in `src/data/defaultData.js`.
 * Editing that file and pushing to `main` is the content workflow — every
 * visitor gets the same data, and nothing is persisted in the browser.
 */
const PortfolioContext = createContext(null);

// Earlier versions cached content in localStorage. Remove those stale keys
// once so returning visitors don't keep dead data around.
try {
  localStorage.removeItem('portfolio_data');
  localStorage.removeItem('portfolio_data_version');
  sessionStorage.removeItem('admin_auth');
} catch {
  /* storage unavailable (privacy mode) — nothing to clean */
}

export function PortfolioProvider({ children, data = portfolioData }) {
  return (
    <PortfolioContext.Provider value={data}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
}
