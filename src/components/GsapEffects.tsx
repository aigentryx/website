"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function GsapEffects() {
  useEffect(() => {
    const cleanups: Array<() => void> = [];

    const ctx = gsap.context(() => {
      // 1. Scroll-scrubbed parallax on the Hero gradient ribbon
      const heroSvg = document.querySelector("#top svg");
      if (heroSvg) {
        gsap.to(heroSvg, {
          yPercent: 18,
          ease: "none",
          scrollTrigger: {
            trigger: "#top",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      // 2. Smooth ScrollTrigger scale-in across #services panels
      const serviceSections = [
        "#website",
        "#search",
        "#estimator",
        "#responses",
        "#quotes",
        "#follow-ups",
      ];
      serviceSections.forEach((selector) => {
        const section = document.querySelector(selector);
        const panel = section?.querySelector(".lg\\:col-span-7");
        if (section && panel) {
          gsap.fromTo(
            panel,
            { scale: 0.97 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top 85%",
                end: "center center",
                scrub: 0.5,
              },
            }
          );
        }
      });

      // 3. Scroll-scrubbed 3D Launch Folder opening & document fan-out
      const launchSection = document.querySelector("#launch");
      const folderFlap = document.querySelector("[data-gsap-folder-flap]");
      const folderSheets = document.querySelector("[data-gsap-folder-sheets]");
      const folderBadge = document.querySelector("[data-gsap-folder-badge]");

      if (launchSection && folderFlap) {
        gsap.fromTo(
          folderFlap,
          { rotateX: 0 },
          {
            rotateX: -22,
            ease: "none",
            scrollTrigger: {
              trigger: launchSection,
              start: "top 75%",
              end: "center center",
              scrub: 1,
            },
          }
        );
      }
      if (launchSection && folderSheets) {
        gsap.fromTo(
          folderSheets,
          { y: 24 },
          {
            y: -14,
            ease: "none",
            scrollTrigger: {
              trigger: launchSection,
              start: "top 75%",
              end: "center center",
              scrub: 1,
            },
          }
        );
      }
      if (launchSection && folderBadge) {
        gsap.fromTo(
          folderBadge,
          { rotate: -10, scale: 0.92 },
          {
            rotate: 12,
            scale: 1.08,
            ease: "none",
            scrollTrigger: {
              trigger: launchSection,
              start: "top 75%",
              end: "center center",
              scrub: 1,
            },
          }
        );
      }

      // 4. Staggered subtle lift for #results cards (never sets opacity: 0 so cards never get stuck hidden)
      const resultCards = gsap.utils.toArray<HTMLElement>("#results button");
      if (resultCards.length > 0) {
        gsap.fromTo(
          resultCards,
          { y: 22, scale: 0.98 },
          {
            y: 0,
            scale: 1,
            duration: 0.55,
            stagger: 0.06,
            ease: "power3.out",
            scrollTrigger: {
              trigger: "#results",
              start: "top 88%",
              once: true,
            },
          }
        );
      }

      // 5. Magnetic CTA pill pull (gsap.quickTo)
      const ctas = gsap.utils.toArray<HTMLElement>('a[href="#book"]');
      ctas.forEach((btn) => {
        const xTo = gsap.quickTo(btn, "x", { duration: 0.35, ease: "power3.out" });
        const yTo = gsap.quickTo(btn, "y", { duration: 0.35, ease: "power3.out" });

        const onMove = (e: MouseEvent) => {
          const rect = btn.getBoundingClientRect();
          const relX = (e.clientX - rect.left - rect.width / 2) * 0.2;
          const relY = (e.clientY - rect.top - rect.height / 2) * 0.25;
          xTo(relX);
          yTo(relY);
        };
        const onLeave = () => {
          xTo(0);
          yTo(0);
        };

        btn.addEventListener("mousemove", onMove);
        btn.addEventListener("mouseleave", onLeave);
        cleanups.push(() => {
          btn.removeEventListener("mousemove", onMove);
          btn.removeEventListener("mouseleave", onLeave);
        });
      });

      ScrollTrigger.refresh();
    });

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  return null;
}
