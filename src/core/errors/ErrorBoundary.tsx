import { Component, type ReactNode } from "react";
import { Alert, Button } from "@mui/material";
export class ErrorBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <main className="p-8">
        <Alert severity="error">
          An unexpected application error occurred.
        </Alert>
        <Button onClick={() => window.location.reload()}>
          Reload application
        </Button>
      </main>
    ) : (
      this.props.children
    );
  }
}
