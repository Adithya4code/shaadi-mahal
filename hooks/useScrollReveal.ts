"use client";
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useScrollReveal() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      const animate = (
        selector: string,
        from: gsap.TweenVars,
        to: gsap.TweenVars = {},
      ) => {
        gsap.utils.toArray<HTMLElement>(selector).forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0, ...from },
            {
              opacity: 1,
              duration: 1,
              ease: "power2.out",
              ...to,
              scrollTrigger: { trigger: el, start: "top 90%", once: true },
            },
          );
        });
      };

      animate('[data-reveal="true"],[data-reveal=""]', { y: 32 }, { y: 0 });
      animate('[data-reveal="left"]', { x: -40 }, { x: 0 });
      animate('[data-reveal="right"]', { x: 40 }, { x: 0 });
      animate('[data-reveal="scale"]', { scale: 0.92 }, { scale: 1 });

      gsap.utils
        .toArray<HTMLElement>("[data-reveal-stagger]")
        .forEach((parent) => {
          gsap.fromTo(
            [...parent.children] as HTMLElement[],
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: "power2.out",
              stagger: 0.1,
              scrollTrigger: { trigger: parent, start: "top 88%", once: true },
            },
          );
        });
    });

    // Let fonts/images paint, then sync
    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, []);
}
