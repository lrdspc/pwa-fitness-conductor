'use client';

import { Component, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div style={{
          padding: '2rem',
          textAlign: 'center',
          border: '4px solid black',
          background: '#fff',
          margin: '1rem'
        }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: 'red' }}>
            OPS! ALGO DEU ERRADO
          </h2>
          <p style={{ marginBottom: '1rem' }}>
            Ocorreu um erro inesperado. Por favor, tente novamente.
          </p>
          {process.env.NODE_ENV === 'development' && this.state.error && (
            <pre style={{
              padding: '1rem',
              background: '#f4f4f4',
              border: '2px solid black',
              overflow: 'auto',
              textAlign: 'left',
              fontSize: '0.75rem'
            }}>
              {this.state.error.message}
            </pre>
          )}
          <button
            onClick={() => this.setState({ hasError: false, error: null })}
            style={{
              marginTop: '1rem',
              padding: '1rem 2rem',
              background: '#39FF14',
              border: '3px solid black',
              fontSize: '1rem',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}
          >
            TENTAR NOVAMENTE
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export function withErrorBoundary<P extends object>(
  Component: React.ComponentType<P>,
  fallback?: ReactNode
) {
  return function WrappedComponent(props: P) {
    return (
      <ErrorBoundary fallback={fallback}>
        <Component {...props} />
      </ErrorBoundary>
    );
  };
}