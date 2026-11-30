import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ClientOnly } from "vite-react-ssg";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import { SeoHead } from "./components/SeoHead";
import { SmoothScroll } from "./components/SmoothScroll";
import { WhatsAppButton } from "./components/WhatsAppButton";
import { LeadPopup } from "./components/LeadPopup";
import { Analytics } from "./components/Analytics";
import { SplashScreen } from "./components/SplashScreen";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 60 * 1000, retry: 1 },
  },
});

function PageFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center" aria-hidden="true">
      <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

/**
 * The frame every page sits in. The router is created by the entry (src/main.tsx), so the same tree
 * renders during the build and in the browser. Parts that only make sense in a real browser are wrapped
 * in ClientOnly, so the build never reaches for window and the saved HTML stays the page itself.
 */
export function Layout() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ClientOnly>{() => <Toaster />}</ClientOnly>
        <ClientOnly>{() => <Sonner />}</ClientOnly>
        <ClientOnly>{() => <SplashScreen />}</ClientOnly>
        <ClientOnly>{() => <Analytics />}</ClientOnly>
        <ClientOnly>{() => <SmoothScroll />}</ClientOnly>
        <SeoHead />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Navigation />
        <main id="main-content" role="main">
          <Suspense fallback={<PageFallback />}>
            <Outlet />
          </Suspense>
        </main>
        <Footer />
        <ClientOnly>{() => <WhatsAppButton />}</ClientOnly>
        <ClientOnly>{() => <LeadPopup />}</ClientOnly>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default Layout;
