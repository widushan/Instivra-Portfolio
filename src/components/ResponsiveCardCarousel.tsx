"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface ResponsiveCardCarouselProps {
  children: React.ReactNode;
  /** Tailwind grid classes applied at desktop breakpoint (e.g. "md:grid md:grid-cols-3 md:gap-8") */
  desktopGridClassName: string;
  /** Breakpoint where horizontal carousel turns into static grid ("md" = 768px, "lg" = 1024px) */
  desktopBreakpoint?: "md" | "lg";
  /** Optional width classes for each slide wrapper below the desktop breakpoint */
  slideClassName?: string;
  /** Extra classes on the track container (e.g. vertical padding for floating badges) */
  trackClassName?: string;
  /** Auto-scroll interval in ms */
  autoPlayInterval?: number;
  /** Accessible label for the carousel region */
  ariaLabel: string;
}

export default function ResponsiveCardCarousel({
  children,
  desktopGridClassName,
  desktopBreakpoint = "md",
  slideClassName,
  trackClassName = "",
  autoPlayInterval = 4200,
  ariaLabel,
}: ResponsiveCardCarouselProps) {
  const items = React.Children.toArray(children);
  const total = items.length;

  const trackRef = useRef<HTMLDivElement>(null);
  const pauseTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [stepCount, setStepCount] = useState(total);
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(false);

  const isCarouselActive = useCallback(() => {
    const el = trackRef.current;
    if (!el) return false;
    return el.scrollWidth > el.clientWidth + 6;
  }, []);

  const computeStepCount = useCallback(() => {
    const el = trackRef.current;
    if (!el || total === 0) return total;
    const firstChild = el.children[0] as HTMLElement | undefined;
    if (!firstChild || firstChild.offsetWidth === 0) return total;
    const visibleCount = Math.max(
      1,
      Math.round(el.clientWidth / firstChild.offsetWidth)
    );
    return Math.max(1, total - visibleCount + 1);
  }, [total]);

  const getTargetScrollLeft = useCallback(
    (container: HTMLDivElement, targetChild: HTMLElement) => {
      const paddingLeft =
        parseFloat(window.getComputedStyle(container).paddingLeft) || 0;
      const maxScrollLeft = Math.max(
        0,
        container.scrollWidth - container.clientWidth
      );
      const rawLeft =
        targetChild.offsetLeft - container.offsetLeft - paddingLeft;
      return Math.min(maxScrollLeft, Math.max(0, rawLeft));
    },
    []
  );

  const scrollToIndex = useCallback(
    (index: number) => {
      const container = trackRef.current;
      if (!container || total === 0) return;

      const steps = computeStepCount();
      const wrappedIndex = ((index % steps) + steps) % steps;
      const targetChild = container.children[wrappedIndex] as
        | HTMLElement
        | undefined;
      if (!targetChild) return;

      // Scroll only the horizontal track (never hijack vertical page scroll)
      container.scrollTo({
        left: getTargetScrollLeft(container, targetChild),
        behavior: "smooth",
      });
      setActiveIndex(wrappedIndex);
    },
    [total, computeStepCount, getTargetScrollLeft]
  );

  const scheduleResume = useCallback((delayMs = 5000) => {
    if (pauseTimeoutRef.current) {
      clearTimeout(pauseTimeoutRef.current);
    }
    setIsPaused(true);
    pauseTimeoutRef.current = setTimeout(() => {
      setIsPaused(false);
    }, delayMs);
  }, []);

  const handlePrev = () => {
    scheduleResume(6000);
    scrollToIndex(activeIndex - 1);
  };

  const handleNext = () => {
    scheduleResume(6000);
    scrollToIndex(activeIndex + 1);
  };

  const handleDotClick = (idx: number) => {
    scheduleResume(6000);
    scrollToIndex(idx);
  };

  // Recompute stepCount on resize (e.g. 1-up mobile vs 2-up tablet)
  useEffect(() => {
    const updateSteps = () => {
      const steps = computeStepCount();
      setStepCount(steps);
      setActiveIndex((prev) => Math.min(prev, steps - 1));
    };

    updateSteps();
    window.addEventListener("resize", updateSteps);
    return () => window.removeEventListener("resize", updateSteps);
  }, [computeStepCount]);

  // Sync activeIndex when user manually swipes/scrolls horizontally
  useEffect(() => {
    const container = trackRef.current;
    if (!container) return;

    let rafId: number | null = null;
    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        if (!isCarouselActive()) return;

        const scrollLeft = container.scrollLeft;
        const steps = computeStepCount();
        let closestIdx = 0;
        let smallestDistance = Number.POSITIVE_INFINITY;

        for (let i = 0; i < steps; i++) {
          const child = container.children[i] as HTMLElement | undefined;
          if (!child) continue;
          const childOffset = getTargetScrollLeft(container, child);
          const dist = Math.abs(childOffset - scrollLeft);
          if (dist < smallestDistance) {
            smallestDistance = dist;
            closestIdx = i;
          }
        }
        setActiveIndex(closestIdx);
      });
    };

    container.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      container.removeEventListener("scroll", handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [isCarouselActive, computeStepCount, getTargetScrollLeft]);

  // Only auto-play while carousel is visible in viewport
  useEffect(() => {
    const container = trackRef.current;
    if (!container || typeof IntersectionObserver === "undefined") {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setIsInView(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.2 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  // Auto-scroll loop on small screens
  useEffect(() => {
    if (isPaused || !isInView || total <= 1) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      if (!isCarouselActive()) return;
      const steps = computeStepCount();
      if (steps <= 1) return;

      setActiveIndex((prev) => {
        const next = (prev + 1) % steps;
        const container = trackRef.current;
        const targetChild = container?.children[next] as
          | HTMLElement
          | undefined;
        if (container && targetChild) {
          container.scrollTo({
            left: getTargetScrollLeft(container, targetChild),
            behavior: "smooth",
          });
        }
        return next;
      });
    }, autoPlayInterval);

    return () => window.clearInterval(timer);
  }, [
    isPaused,
    isInView,
    total,
    autoPlayInterval,
    isCarouselActive,
    computeStepCount,
    getTargetScrollLeft,
  ]);

  useEffect(() => {
    return () => {
      if (pauseTimeoutRef.current) clearTimeout(pauseTimeoutRef.current);
    };
  }, []);

  const hideControlsClass =
    desktopBreakpoint === "lg" ? "lg:hidden" : "md:hidden";
  const resetOverflowClass =
    desktopBreakpoint === "lg"
      ? "lg:overflow-visible lg:snap-none lg:py-0"
      : "md:overflow-visible md:snap-none md:py-0";

  // Full complete cards per viewport (zero half-cut cards):
  // - <768px: 1 complete card (w-full)
  // - Pricing 768px–1023px: 2 complete cards (md:w-[calc(50%-0.625rem)])
  const defaultSlideClass =
    desktopBreakpoint === "lg"
      ? "shrink-0 w-full px-0.5 md:w-[calc(50%-0.625rem)] md:px-0 lg:w-auto lg:shrink snap-start flex"
      : "shrink-0 w-full px-0.5 md:w-auto md:px-0 md:shrink snap-start flex";

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => scheduleResume(6000)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      {/* Horizontal Scroll Track (Mobile/Tablet) -> Static Grid (Desktop) */}
      <div
        ref={trackRef}
        className={`flex items-stretch gap-4 md:gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar py-2 ${resetOverflowClass} ${desktopGridClassName} ${trackClassName}`}
      >
        {items.map((child, idx) => (
          <div
            key={idx}
            className={`${slideClassName ?? defaultSlideClass} [&>*]:w-full`}
          >
            {child}
          </div>
        ))}
      </div>

      {/* Mobile / Small-Screen Arrow Controls + Dots */}
      {stepCount > 1 && (
        <div
          className={`mt-5 flex items-center justify-between gap-4 ${hideControlsClass}`}
        >
          {/* Progress Dots */}
          <div
            className="flex items-center gap-2"
            role="tablist"
            aria-label="Slide pagination"
          >
            {Array.from({ length: stepCount }).map((_, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Go to slide ${idx + 1} of ${stepCount}`}
                  onClick={() => handleDotClick(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "w-7 bg-brand-500 shadow-xs"
                      : "w-2 bg-brand-200 hover:bg-brand-300"
                  }`}
                />
              );
            })}
          </div>

          {/* Left & Right Arrow Buttons */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous card"
              className="w-10 h-10 rounded-full bg-white border border-brand-200 text-dark-forest hover:bg-brand-500 hover:text-white hover:border-brand-500 shadow-xs transition-all duration-200 flex items-center justify-center active:scale-95 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next card"
              className="w-10 h-10 rounded-full bg-dark-forest text-white border border-dark-forest hover:bg-brand-500 hover:border-brand-500 shadow-soft transition-all duration-200 flex items-center justify-center active:scale-95 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
