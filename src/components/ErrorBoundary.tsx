import { Component, type ErrorInfo, type ReactNode } from "react";
import { SITE } from "@/data/site";

interface State {
  failed: boolean;
}

/** Last-resort fallback so a render error never leaves a blank page. */
export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Portfolio render error:", error, info.componentStack);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main className="shell flex min-h-screen flex-col justify-center gap-4 py-24">
        <p className="kicker">Something went wrong</p>
        <h1 className="text-4xl font-semibold tracking-tight">This page failed to load.</h1>
        <p className="max-w-prose text-fg-muted">
          Try reloading. If it keeps happening, email{" "}
          <a className="text-ice underline underline-offset-4" href={`mailto:${SITE.email}`}>
            {SITE.email}
          </a>
          .
        </p>
      </main>
    );
  }
}
