import { Navigate } from 'react-router-dom';
import { usePortfolio } from '../context/PortfolioContext';

/**
 * A wrapper component for routes that require admin authentication.
 * Redirects to the login page if the user is not authenticated.
 */
const ProtectedRoute = ({ children }) => {
  const { isAdmin } = usePortfolio();

  if (!isAdmin) {
    return <Navigate to="/admin" replace />;
  }

  return children;
};

export default ProtectedRoute;
