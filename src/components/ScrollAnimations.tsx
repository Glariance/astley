"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function ScrollAnimations() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let ctx: { revert: () => void } | null = null;
    let cancelled = false;

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ default: gsap }, { ScrollTrigger }]) => {
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);

        ctx = gsap.context(() => {
          const mm = gsap.matchMedia();

          mm.add("(prefers-reduced-motion: no-preference)", () => {
            gsap.utils
              .toArray<HTMLElement>("main section h2, main section h1:not(:first-of-type)")
              .forEach((el) => {
                if (el.dataset.reveal != null || el.dataset.noReveal != null) return;
                el.dataset.reveal = "up";
              });

            gsap.utils.toArray<HTMLElement>("main section .grid").forEach((el) => {
              if (
                el.dataset.revealStagger != null ||
                el.dataset.noReveal != null ||
                el.children.length < 2
              )
                return;
              el.dataset.revealStagger = "";
            });

            gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
              const dir = el.dataset.reveal || "up";
              const delay = parseFloat(el.dataset.delay || "0");
              const from: gsap.TweenVars = { opacity: 0 };
              if (dir === "up") from.y = 40;
              if (dir === "down") from.y = -40;
              if (dir === "left") from.x = 40;
              if (dir === "right") from.x = -40;
              if (dir === "scale") from.scale = 0.92;

              const section = el.closest("section");
              const trigger = section ?? el;

              gsap.set(el, from);
              gsap.fromTo(el, from, {
                opacity: 1,
                x: 0,
                y: 0,
                scale: 1,
                duration: 1,
                delay,
                ease: "power3.out",
                immediateRender: false,
                scrollTrigger: {
                  trigger,
                  start: "top 82%",
                  end: "bottom 18%",
                  toggleActions: "play reverse play reverse",
                },
              });
            });

            gsap.utils.toArray<HTMLElement>("[data-reveal-stagger]").forEach((group) => {
              const children = Array.from(group.children) as HTMLElement[];
              if (!children.length) return;

              const section = group.closest("section");
              const trigger = section ?? group;

              gsap.set(children, { opacity: 0, y: 40 });
              gsap.fromTo(
                children,
                { opacity: 0, y: 40 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.9,
                  ease: "power3.out",
                  stagger: 0.1,
                  immediateRender: false,
                  scrollTrigger: {
                    trigger,
                    start: "top 82%",
                    end: "bottom 18%",
                    toggleActions: "play reverse play reverse",
                  },
                },
              );
            });

            gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
              const intensity = parseFloat(el.dataset.parallax || "0.15");
              gsap.to(el, {
                yPercent: -intensity * 100,
                ease: "none",
                scrollTrigger: {
                  trigger: el,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              });
            });
          });

          requestAnimationFrame(() => ScrollTrigger.refresh());
        });
      },
    );

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [pathname]);

  return null;
}
