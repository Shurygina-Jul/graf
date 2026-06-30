import { Component, type ErrorInfo } from 'react';
import type { ErrorBoundaryProps, ErrorBoundaryState } from '@/components/ErrorBoundary/types';

const errorStyle: React.CSSProperties = {
  borderRadius: 4,
  border: '1px solid #fca5a5',
  background: '#fef2f2',
  padding: 16,
  fontSize: 14,
  color: '#991b1b',
};

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Ошибка рендера графика:', error, info);
  }

  render() {
    if (this.state.error) {
      return (
        <div style={errorStyle}>
          <p style={{ fontWeight: 500, margin: 0 }}>Не удалось отрисовать график</p>
          <pre style={{ marginTop: 8, marginBottom: 0, whiteSpace: 'pre-wrap', fontSize: 12 }}>
            {this.state.error.message}
          </pre>
        </div>
      );
    }

    return this.props.children;
  }
}
