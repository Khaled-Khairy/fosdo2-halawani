import { memo, useState } from "react";
import { resolveMenuImage } from "../data/menu";

interface MenuImageProps {
  src?: string;
  fallbackSrc: string;
  alt: string;
  className?: string;
  loading?: "eager" | "lazy";
  fetchPriority?: "high" | "low" | "auto";
}

/**
 * Renders a local menu image with a two-stage fallback:
 * 1. Empty or missing paths resolve immediately to `fallbackSrc`.
 * 2. Broken image requests switch to `fallbackSrc` on `onError`, or a styled
 *    placeholder box if the fallback itself cannot be loaded.
 */
export const MenuImage = memo(function MenuImage({
  src,
  fallbackSrc,
  alt,
  className,
  loading = "lazy",
  fetchPriority,
}: MenuImageProps) {
  const resolvedInitial = resolveMenuImage(src, fallbackSrc);
  const [erroredSrcs, setErroredSrcs] = useState<{
    primary?: string;
    fallback?: string;
  }>({});

  const primaryFailed = erroredSrcs.primary === resolvedInitial;
  const fallbackFailed = erroredSrcs.fallback === fallbackSrc;
  const currentSrc = primaryFailed ? fallbackSrc : resolvedInitial;
  const isFallback = currentSrc === fallbackSrc && src !== fallbackSrc;

  if (fallbackFailed || (resolvedInitial === fallbackSrc && primaryFailed)) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={[className, "menu-image--placeholder"].filter(Boolean).join(" ")}
      >
        <span>{alt}</span>
      </div>
    );
  }

  const combinedClassName = [
    className,
    isFallback ? "menu-image--fallback" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <img
      src={currentSrc}
      alt={alt}
      className={combinedClassName}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      onError={() => {
        if (currentSrc !== fallbackSrc) {
          setErroredSrcs((prev) => ({ ...prev, primary: resolvedInitial }));
        } else {
          setErroredSrcs((prev) => ({ ...prev, fallback: fallbackSrc }));
        }
      }}
    />
  );
});
