import React from "react";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("Application rendering error:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="error-screen">
          <h1>Something went wrong</h1>
          <p>The page could not be displayed.</p>
          <button
            className="primary-button"
            onClick={() => window.location.reload()}
          >
            Reload application
          </button>
        </main>
      );
    }

    return this.props.children;
  }
}
