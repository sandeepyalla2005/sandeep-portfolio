import React from 'react';

interface State {
  hasError: boolean;
}

export default class CanvasErrorBoundary extends React.Component<
  { children: React.ReactNode },
  State
> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch() {
    // Gracefully hide 3D accent if WebGL fails to initialize.
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}
