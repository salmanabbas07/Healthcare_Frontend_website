import { useEffect, useRef, useState } from "react";

/**
 * Returns [ref, isNear] where `isNear` flips true once the observed element
 * comes within `rootMargin` of the viewport so carousel slides can preload cleanly.
 */
export function useNearViewport(rootMargin = "500px 0px") {
  const [isNear, setIsNear] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsNear(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin]);

  return [ref, isNear];
}

/**
 * Builds responsive WebP srcSet and resized fallback URLs from an original image path.
 */
export function getOptimizedImageSources(imagePath, { smallW, largeW, fallbackW, ext = "jpg", useDensity = false }) {
  const match = imagePath.match(/([^/\\]+)\.\w+$/);
  const base = match ? match[1] : null;
  if (!base) {
    return { webpSrcSet: undefined, fallback: imagePath };
  }
  const webpSrcSet = useDensity
    ? `/images/opt/${base}-${smallW}.webp 1x, /images/opt/${base}-${largeW}.webp 2x`
    : `/images/opt/${base}-${smallW}.webp ${smallW}w, /images/opt/${base}-${largeW}.webp ${largeW}w`;
  return {
    webpSrcSet,
    fallback: `/images/opt/${base}-${fallbackW}.${ext}`,
  };
}
