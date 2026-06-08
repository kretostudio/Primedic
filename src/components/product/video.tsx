"use client";

import { Container } from "@/components/ui/container";
import { getHeartsaveMypad } from "@/lib/get-content";
import { useLocale } from "next-intl";

export function ProductVideo() {
  const locale = useLocale();
  const heartsaveMypad = getHeartsaveMypad(locale);

  const { videoSrc, heading, description } = heartsaveMypad.video;

  return (
    <section className="relative overflow-hidden py-[70px] md:py-[90px]">
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(256.46deg, rgba(197, 39, 39, 0.92) 4%, rgba(26, 29, 33, 0.94) 96%)",
        }}
      />

      <Container width="wide">
        <header className="mx-auto mb-10 max-w-[640px] text-center md:mb-12">
          <h2 className="text-white">{heading}</h2>
          <p className="text-lead mt-3 text-white/80">{description}</p>
        </header>

        <div className="relative mx-auto w-full max-w-[1150px] overflow-hidden rounded-[19px] border border-white/15 md:rounded-[32px]">
          <div className="relative aspect-video w-full">
            <video
              src={videoSrc}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="absolute inset-0 h-full w-full object-cover"
            />
            {/* Subtle overlay so it reads as background, not foreground player */}
            <div
              aria-hidden
              className="absolute inset-0"
              style={{ background: "rgba(15, 10, 10, 0.30)" }}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
