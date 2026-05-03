"use client";
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useScrollReveal() {
  useEffect(() => {
    // Kill any stale triggers from previous page
    ScrollTrigger.getAll().forEach((t) => t.kill());

    const ctx = gsap.context(() => {
      const animate = (
        selector: string,
        from: gsap.TweenVars,
        to: gsap.TweenVars,
      ) => {
        gsap.utils.toArray<HTMLElement>(selector).forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0, ...from },
            {
              opacity: 1,
              duration: 0.85,
              ease: "power2.out",
              ...to,
              scrollTrigger: { trigger: el, start: "top 92%", once: true },
            },
          );
        });
      };

      animate('[data-reveal="true"],[data-reveal=""]', { y: 28 }, { y: 0 });
      animate('[data-reveal="left"]', { x: -36 }, { x: 0 });
      animate('[data-reveal="right"]', { x: 36 }, { x: 0 });
      animate('[data-reveal="scale"]', { scale: 0.93 }, { scale: 1 });

      gsap.utils
        .toArray<HTMLElement>("[data-reveal-stagger]")
        .forEach((parent) => {
          gsap.fromTo(
            [...parent.children] as HTMLElement[],
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              ease: "power2.out",
              stagger: 0.09,
              scrollTrigger: { trigger: parent, start: "top 90%", once: true },
            },
          );
        });
    });

    // Small delay to let DOM paint after route transition
    const t = setTimeout(() => ScrollTrigger.refresh(), 100);

    return () => {
      ctx.revert();
      clearTimeout(t);
    };
  }, []);
}
