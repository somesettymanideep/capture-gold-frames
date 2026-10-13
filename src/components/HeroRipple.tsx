import { Suspense, lazy, useCallback, useEffect, useState } from "react";
import { RippleDistortion } from "@/components/RippleDistortionTypes";

const RippleCanvas = lazy(() => import("@/components/RippleDistortion"));

export function HeroRipple({ src, swapKey }: { src: string; swapKey: number }) {
  const [loadedCount, setLoadedCount] = useState(0);
  const [hidden, setHidden] = useState(true);

  const handleSwap = useCallback(() => setLoadedCount((c) => c + 1), []);

  useEffect(() => {
    setHidden(true);
  }, [swapKey]);

  useEffect(() => {
    if (loadedCount === 0) return;
    const raf = requestAnimationFrame(() => setHidden(false));
    return () => cancelAnimationFrame(raf);
  }, [loadedCount]);

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 z-[5] transition-opacity duration-1000 ease-out ${
        hidden ? "opacity-0" : "opacity-100"
      }`}
    >
      <Suspense fallback={null}>
        <RippleCanvas
          src={src}
          brushSize={140}
          strength={0.14}
          swirl={1}
          rings={3}
          spread={5}
          fade={3}
          spacing={18}
          glint={0.22}
          tint="#D4A72C"
          tintAmount={0.12}
          highlightColor="#F4D47A"
          grayscale={false}
          trigger="both"
          clickStrength={2}
          quality="medium"
          onSwap={handleSwap}
        />
      </Suspense>
    </div>
  );
}
