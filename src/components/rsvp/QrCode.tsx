"use client";

import { useEffect, useState } from "react";

/** Renders the QR as crisp inline SVG. The qrcode library loads only when a pass is shown. */
export function QrCode({ value, label, className }: { value: string; label: string; className?: string }) {
  const [result, setResult] = useState<{ value: string; svg: string } | null>(null);

  useEffect(() => {
    let alive = true;
    import("qrcode")
      .then((QR) =>
        QR.toString(value, {
          type: "svg",
          errorCorrectionLevel: "M",
          margin: 1,
          color: { dark: "#070a1a", light: "#ffffff" },
        }),
      )
      .then((svg) => {
        if (alive) setResult({ value, svg });
      })
      .catch(() => {
        /* the registration ID is shown as text anyway */
      });
    return () => {
      alive = false;
    };
  }, [value]);

  if (!result || result.value !== value) {
    return (
      <div role="img" aria-label={`${label} (loading)`} className={className}>
        <div className="size-full animate-pulse rounded-lg bg-ink-950/10" />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={label}
      className={`${className ?? ""} [&>svg]:block [&>svg]:size-full`}
      dangerouslySetInnerHTML={{ __html: result.svg }}
    />
  );
}
