import { useState } from "react";

import { cn } from "../lib/cn";

const FALLBACK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#D4A843"/>
      <stop offset="100%" stop-color="#FDFBF4"/>
    </linearGradient>
  </defs>
  <rect width="120" height="120" fill="url(#bg)" rx="4"/>
  <!-- Chef hat -->
  <ellipse cx="60" cy="62" rx="22" ry="6" fill="#0B0B0E" opacity="0.18"/>
  <rect x="38" y="44" width="44" height="20" rx="2" fill="#0B0B0E" opacity="0.14"/>
  <ellipse cx="60" cy="44" rx="22" ry="12" fill="white" opacity="0.55"/>
  <ellipse cx="60" cy="34" rx="12" ry="13" fill="white" opacity="0.5"/>
  <!-- Cutlery -->
  <line x1="30" y1="75" x2="30" y2="95" stroke="#0B0B0E" stroke-width="2.5" stroke-linecap="round" opacity="0.3"/>
  <ellipse cx="30" cy="70" rx="4" ry="6" fill="none" stroke="#0B0B0E" stroke-width="2.5" opacity="0.3"/>
  <line x1="90" y1="75" x2="90" y2="95" stroke="#0B0B0E" stroke-width="2.5" stroke-linecap="round" opacity="0.3"/>
  <line x1="90" y1="65" x2="90" y2="75" stroke="#0B0B0E" stroke-width="2.5" stroke-linecap="round" opacity="0.3"/>
  <line x1="86" y1="65" x2="86" y2="72" stroke="#0B0B0E" stroke-width="1.5" stroke-linecap="round" opacity="0.3"/>
  <line x1="94" y1="65" x2="94" y2="72" stroke="#0B0B0E" stroke-width="1.5" stroke-linecap="round" opacity="0.3"/>
</svg>`;

const FALLBACK_DATA_URL = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(FALLBACK_SVG)}`;

interface ImageWithFallbackProps {
  src?: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  width?: number;
  height?: number;
  priority?: boolean;
}

export function ImageWithFallback({
  src,
  alt,
  className,
  objectPosition = "50% 50%",
  width,
  height,
  priority = false,
}: ImageWithFallbackProps) {
  const [errored, setErrored] = useState(false);

  const imgSrc = !src || errored ? FALLBACK_DATA_URL : src;

  return (
    <img
      src={imgSrc}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      onError={() => setErrored(true)}
      style={{ objectPosition }}
      className={cn("object-cover", className)}
    />
  );
}
