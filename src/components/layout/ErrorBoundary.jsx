import { Component } from "react";
import { Disc3 } from "lucide-react";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    // In a real deployment this is where you'd report to an error-tracking
    // service (Sentry, etc.) rather than just logging.
    console.error("Groove & Co. crashed:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-ink px-6 text-center">
          <Disc3 size={36} className="text-stone" />
          <h1 className="font-serif text-2xl text-paper">Something skipped a groove.</h1>
          <p className="max-w-sm text-sm text-stone">
            The page hit an unexpected error. Your bag is safe — try reloading the page.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="gs-focus rounded-full bg-amber px-6 py-3 text-sm font-semibold text-ink"
          >
            Reload page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
