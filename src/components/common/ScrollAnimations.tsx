"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const EASE = "power3.out";
const OFFSETS: Record<string, gsap.TweenVars> = {
  up: { y: 28 },
  left: { x: -36 },
  right: { x: 36 },
  scale: { scale: 0.94 },
};

declare global {
  interface Window {
    __gsapReady?: boolean;
  }
}

/**
 * Site-wide scroll motion layer. Adds animation only — it never changes layout, colours or content.
 * - Lenis smooth scrolling, synced to GSAP's ticker and ScrollTrigger
 * - reveals for [data-reveal] elements (staggered via their delays), section headings and card grids
 * - parallax for [data-parallax] images, hero backgrounds and decorative blobs
 * - pinned hero "curtain" on large screens, scrubbed transitions into dark bands, timeline line draw
 * Everything is rebuilt per route inside a gsap.context and reverted on cleanup.
 * prefers-reduced-motion: no smooth scroll, no animation (content shows as-is).
 */
export function ScrollAnimations() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  // Lenis — created once.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.1, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true, anchors: { offset: -88 } });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Pause smooth scrolling while a menu / lightbox locks the page.
    const mo = new MutationObserver(() => {
      if (document.body.style.overflow === "hidden") lenis.stop();
      else lenis.start();
    });
    mo.observe(document.body, { attributes: true, attributeFilter: ["style"] });

    return () => {
      mo.disconnect();
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Per-route animations.
  useEffect(() => {
    const root = document.documentElement;
    window.__gsapReady = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.remove("gsap-anim");
      return;
    }
    lenisRef.current?.scrollTo(0, { immediate: true, force: true });

    const main = document.getElementById("main");
    if (!main) return;
    const restore: Array<() => void> = [];
    const mm = gsap.matchMedia();

    const seen = new WeakSet<HTMLElement>();
    const ctx = gsap.context(() => {
      /* 1 · [data-reveal] — fade / slide / scale in, each with its own delay (keeps existing stagger). */
      gsap.utils.toArray<HTMLElement>("[data-reveal]", main).forEach(revealEl);
    }, main);

    function revealEl(el: HTMLElement) {
        if (seen.has(el)) return;
        seen.add(el);
        const from = OFFSETS[el.dataset.reveal ?? "up"] ?? OFFSETS.up;
        gsap.fromTo(
          el,
          { autoAlpha: 0, ...from },
          {
            autoAlpha: 1, x: 0, y: 0, scale: 1,
            duration: 0.75,
            // Keep the existing stagger but never leave a card waiting blank for long.
            delay: Math.min(Number(el.dataset.revealDelay ?? 0), 0.24),
            ease: EASE,
            scrollTrigger: { trigger: el, start: "top 97%", once: true },
            onComplete: () => {
              el.classList.add("is-revealed");
              gsap.set(el, { clearProps: "transform,visibility" });
            },
          },
        );
    }

    ctx.add(() => {
      const sections = Array.from(main.querySelectorAll<HTMLElement>("section"));
      const hero = sections[0] && sections[0].classList.contains("min-h-[100svh]") ? sections[0] : null;
      const inHero = (el: Element) => !!hero && hero.contains(el);
      const inSwiper = (el: Element) => !!el.closest(".swiper");

      /* 2 · Section headings not already wrapped in a reveal: eyebrow → title → intro, staggered. */
      main.querySelectorAll<HTMLElement>("h2").forEach((h2) => {
        if (inHero(h2) || inSwiper(h2) || h2.closest("[data-reveal]") || h2.classList.contains("sr-only")) return;
        const parts = [h2.previousElementSibling, h2, h2.nextElementSibling].filter(
          (n): n is HTMLElement => !!n && (n === h2 || n.matches(".eyebrow, p")),
        );
        gsap.from(parts, { autoAlpha: 0, y: 34, duration: 0.8, ease: EASE, stagger: 0.08, clearProps: "transform,visibility", scrollTrigger: { trigger: h2, start: "top 95%", once: true } });
      });

      /* 3 · Card grids without their own reveal: staggered fade-up as each row arrives. */
      const cards = gsap.utils
        .toArray<HTMLElement>('ul[class*="grid"] > li, ol[class*="grid"] > li', main)
        .filter((li) => !li.hasAttribute("data-reveal") && !li.closest("[data-reveal]") && !inHero(li) && !inSwiper(li) && li.offsetHeight > 80);
      if (cards.length) {
        gsap.set(cards, { autoAlpha: 0, y: 40 });
        ScrollTrigger.batch(cards, {
          start: "top 97%",
          once: true,
          onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.7, ease: EASE, stagger: 0.07, clearProps: "transform,visibility" }),
        });
      }

      /* 4 · Image parallax + soft clip reveal for [data-parallax] frames. */
      main.querySelectorAll<HTMLElement>("[data-parallax]").forEach((frame) => {
        const inner = frame.querySelector<HTMLElement>("[data-parallax-inner]");
        const d = Number(frame.dataset.parallax ?? 60);
        if (inner) {
          gsap.fromTo(inner, { y: -d / 2 }, { y: d / 2, ease: "none", scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true } });
        }
        gsap.fromTo(
          frame,
          { clipPath: "inset(8% 6% 8% 6% round 2rem)" },
          { clipPath: "inset(0% 0% 0% 0% round 2rem)", duration: 1.3, ease: "power3.inOut", clearProps: "clipPath", scrollTrigger: { trigger: frame, start: "top 88%", once: true } },
        );
      });

      /* 5 · Decorative background blobs drift slowly (skips ones with their own CSS animation). */
      main.querySelectorAll<HTMLElement>('section [aria-hidden="true"][class*="blur-3xl"]').forEach((blob) => {
        if (inHero(blob) || /\banimate-/.test(blob.className)) return;
        const sec = blob.closest("section");
        gsap.fromTo(blob, { y: -50 }, { y: 50, ease: "none", scrollTrigger: { trigger: sec ?? blob, start: "top bottom", end: "bottom top", scrub: 1 } });
      });

      /* 6 · Dark colour bands open up as they enter — a smooth hand-off between light and dark sections. */
      sections.slice(1).forEach((sec) => {
        if (!sec.classList.contains("text-white")) return;
        gsap.fromTo(
          sec,
          { clipPath: "inset(0% 2.5% 0% 2.5% round 2.5rem)" },
          { clipPath: "inset(0% 0% 0% 0% round 0rem)", ease: "none", scrollTrigger: { trigger: sec, start: "top bottom", end: "top 30%", scrub: true }, onComplete: () => gsap.set(sec, { clearProps: "clipPath" }) },
        );
      });

      /* 7 · Timeline connector draws itself while scrolling (About → journey). */
      main.querySelectorAll<HTMLElement>("ol > span[aria-hidden='true']").forEach((line) => {
        gsap.fromTo(line, { scaleX: 0, transformOrigin: "left center" }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: line.parentElement, start: "top 80%", end: "bottom 60%", scrub: true } });
      });

      /* 8 · Hero: background drifts and content eases away as you scroll. */
      if (hero) {
        const bg = hero.firstElementChild as HTMLElement | null;
        const content = hero.querySelector<HTMLElement>(":scope > .relative.z-10");
        const st = { trigger: hero, start: "top top", end: "bottom top", scrub: true } as const;
        if (bg) gsap.fromTo(bg, { yPercent: 0, scale: 1 }, { yPercent: 14, scale: 1.06, ease: "none", scrollTrigger: st });
        if (content) gsap.to(content, { y: -90, autoAlpha: 0.15, ease: "none", scrollTrigger: st });

        /* Pinned "curtain": on large screens the next section slides up over the hero. */
        mm.add("(min-width: 1024px)", () => {
          const next = hero.nextElementSibling as HTMLElement | null;
          if (!next) return;
          const prev = { position: next.style.position, zIndex: next.style.zIndex, backgroundColor: next.style.backgroundColor };
          const cs = getComputedStyle(next);
          next.style.position = cs.position === "static" ? "relative" : next.style.position;
          next.style.zIndex = "2";
          if (cs.backgroundColor === "rgba(0, 0, 0, 0)" && cs.backgroundImage === "none") next.style.backgroundColor = getComputedStyle(document.body).backgroundColor;
          restore.push(() => Object.assign(next.style, prev));
          ScrollTrigger.create({ trigger: hero, start: "top top", end: "bottom top", pin: true, pinSpacing: false });
        });
      }
    }, main);

    // Reveal targets mounted later (filter changes, client-rendered lists) get the same treatment.
    const mo = new MutationObserver((records) => {
      for (const r of records) {
        r.addedNodes.forEach((n) => {
          if (!(n instanceof HTMLElement)) return;
          const found = n.matches("[data-reveal]") ? [n] : Array.from(n.querySelectorAll<HTMLElement>("[data-reveal]"));
          found.forEach((el) => ctx.add(() => revealEl(el)));
        });
      }
    });
    mo.observe(main, { childList: true, subtree: true });

    root.classList.add("gsap-ready");
    // Images and fonts can change heights after first paint.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    const t = window.setTimeout(refresh, 600);

    return () => {
      mo.disconnect();
      window.clearTimeout(t);
      window.removeEventListener("load", refresh);
      mm.revert();
      ctx.revert();
      restore.forEach((fn) => fn());
    };
  }, [pathname]);

  return null;
}
