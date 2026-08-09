import { Component } from 'react';

/**
 * ErrorBoundary — wraps individual sections so a single crash
 * doesn't bring down the entire portfolio page.
 */
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    // Log to console in development; swap for a real logger in production
    if (import.meta.env.DEV) {
      console.error('[ErrorBoundary] Section crashed:', error, info.componentStack);
    }
  }

  render() {
    if (this.state.hasError) {
      // Return null to silently hide the broken section rather than
      // showing an ugly error state on the live portfolio
      return this.props.fallback || null;
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
