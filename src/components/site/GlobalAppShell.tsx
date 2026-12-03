import { QueryClientProvider, type QueryClient } from "@tanstack/react-query";
import { lazy, Suspense, type ReactNode } from "react";
import { WaFunnelProvider } from "@/components/site/WaFunnelModal";
import { CartDrawerGate } from "@/components/site/CartDrawerGate";
import { Toaster } from "@/components/ui/sonner";

const AuthErrorGuard = lazy(() =>
  import("@/components/site/AuthErrorGuard").then(({ AuthErrorGuard }) => ({ default: AuthErrorGuard })),
);
const SpacingDebugOverlay = lazy(() =>
  import("@/components/site/SpacingDebugOverlay").then(({ SpacingDebugOverlay }) => ({ default: SpacingDebugOverlay })),
);

type GlobalAppShellProps = {
  queryClient: QueryClient;
  needsAuthGuard: boolean;
  showSpacingDebug: boolean;
  children: ReactNode;
};

/** Global providers are kept out of the Presença Web Essencial entry path. */
export function GlobalAppShell({
  queryClient,
  needsAuthGuard,
  showSpacingDebug,
  children,
}: GlobalAppShellProps) {
  return (
    <QueryClientProvider client={queryClient}>
      <WaFunnelProvider>
        {needsAuthGuard ? <Suspense fallback={null}><AuthErrorGuard /></Suspense> : null}
        {children}
        <CartDrawerGate />
        <Toaster position="top-center" richColors />
        {showSpacingDebug ? <Suspense fallback={null}><SpacingDebugOverlay /></Suspense> : null}
      </WaFunnelProvider>
    </QueryClientProvider>
  );
}
