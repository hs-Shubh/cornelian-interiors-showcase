import { lazy, Suspense } from "react";
import { useReducedMotion } from "framer-motion";
import { ClientOnly } from "vite-react-ssg";

const Lottie = lazy(() => import("lottie-react"));

interface LottiePlayerProps {
  animationData: unknown;
  className?: string;
  loop?: boolean;
}

/**
 * Lottie wrapper that honours prefers-reduced-motion: it freezes on the first frame (no autoplay or
 * loop) when the user opts out of motion. The player itself needs a browser, so it loads only there and
 * the page's text is still written out during the build.
 */
export function LottiePlayer({ animationData, className, loop = true }: LottiePlayerProps) {
  const reduce = useReducedMotion();
  return (
    <ClientOnly fallback={<div className={className} aria-hidden="true" />}>
      {() => (
        <Suspense fallback={<div className={className} aria-hidden="true" />}>
          <Lottie
            animationData={animationData}
            loop={loop && !reduce}
            autoplay={!reduce}
            className={className}
          />
        </Suspense>
      )}
    </ClientOnly>
  );
}
