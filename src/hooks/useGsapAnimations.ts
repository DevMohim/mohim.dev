"use client";

import { useEffect, useLayoutEffect, type RefObject } from "react";
import {
  gsap,
  ScrollTrigger,
  SplitText,
  ANIM_VARIANTS,
  ANIM_END,
  isAnimVariant,
} from "@/lib/gsap";

/* useLayoutEffect never runs during SSR — swap it out to avoid the warning. */
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const EASE = "power3.out";
const DURATION = 0.9;
const STAGGER_DEFAULT = 0.12;
const SCROLL_START = "top 85%";

/**
 * GSAP leaves an inline `translate: none` behind whenever it owns an
 * element's transform (it folds Tailwind v4's standalone `translate`
 * property into its own). That would silently disable Tailwind hover
 * lift/scale utilities on cards, so the transform is cleared once each
 * tween finishes and the CSS hover states take over again.
 */
const CLEAR_TRANSFORM = "transform";

function queryAll<T extends Element>(root: ParentNode, selector: string): T[] {
  return Array.from(root.querySelectorAll<T>(selector));
}

/** The hero plays its entrance on load; its elements are never scroll-revealed. */
const inHero = (el: Element) => el.closest("#hero") !== null;

/* ------------------------------------------------------------------ */
/*  Hero: one orchestrated timeline on mount                           */
/* ------------------------------------------------------------------ */

function playHeroEntrance(root: HTMLElement) {
  const hero = root.querySelector<HTMLElement>("#hero");
  if (!hero) return;

  const tl = gsap.timeline({ defaults: { ease: EASE } });

  // Status pill drops in from above.
  const badge = queryAll<HTMLElement>(hero, "[data-anim='fade-down']");
  if (badge.length) {
    tl.fromTo(
      badge,
      { ...ANIM_VARIANTS["fade-down"] },
      { ...ANIM_END, duration: 0.7 },
      0
    );
  }

  // Name cascades in word by word (SplitText with per-word masks).
  const title = hero.querySelector<HTMLElement>("[data-split]");
  if (title) {
    const split = new SplitText(title, { type: "words", mask: "words" });
    tl.fromTo(
      split.words,
      { yPercent: 115, autoAlpha: 0 },
      { yPercent: 0, autoAlpha: 1, duration: 1, ease: "power4.out", stagger: 0.07 },
      0.15
    );
  }

  // Typewriter row, then the intro paragraph (DOM order, staggered).
  const copy = queryAll<HTMLElement>(hero, "[data-anim='fade-up']");
  if (copy.length) {
    tl.fromTo(
      copy,
      { ...ANIM_VARIANTS["fade-up"] },
      { ...ANIM_END, duration: 0.8, stagger: 0.15 },
      0.5
    );
  }

  // Profile showcase scales up early so the right column isn't empty.
  const showcase = queryAll<HTMLElement>(hero, "[data-anim='zoom-in']");
  if (showcase.length) {
    tl.fromTo(
      showcase,
      { ...ANIM_VARIANTS["zoom-in"] },
      { ...ANIM_END, duration: 1.1, clearProps: CLEAR_TRANSFORM },
      0.3
    );
  }

  // CTA buttons, then the social icons.
  queryAll<HTMLElement>(hero, "[data-anim-stagger='fade-up']").forEach((group) => {
    tl.fromTo(
      Array.from(group.children),
      { ...ANIM_VARIANTS["fade-up"] },
      {
        ...ANIM_END,
        duration: 0.7,
        stagger: 0.1,
        clearProps: CLEAR_TRANSFORM,
      },
      0.85
    );
  });

  queryAll<HTMLElement>(hero, "[data-anim-stagger='pop']").forEach((group) => {
    tl.fromTo(
      Array.from(group.children),
      { ...ANIM_VARIANTS["pop"] },
      {
        ...ANIM_END,
        duration: 0.6,
        stagger: 0.06,
        ease: "back.out(1.7)",
        clearProps: CLEAR_TRANSFORM,
      },
      1.15
    );
  });

  // Floating badges around the portrait pop in last.
  const floats = queryAll<HTMLElement>(hero, "[data-anim='pop']");
  if (floats.length) {
    tl.fromTo(
      floats,
      { ...ANIM_VARIANTS["pop"] },
      {
        ...ANIM_END,
        duration: 0.6,
        stagger: 0.12,
        ease: "back.out(2)",
        clearProps: CLEAR_TRANSFORM,
      },
      1.25
    );
  }
}

/* ------------------------------------------------------------------ */
/*  Sections: scroll-triggered reveals                                 */
/* ------------------------------------------------------------------ */

function setupScrollReveals(root: HTMLElement) {
  // Single elements — section badges, panels, the contact form, …
  queryAll<HTMLElement>(root, "[data-anim]").forEach((el) => {
    if (inHero(el)) return;
    const variant = el.dataset.anim;
    if (!isAnimVariant(variant)) return;

    gsap.fromTo(
      el,
      { ...ANIM_VARIANTS[variant] },
      {
        ...ANIM_END,
        duration: DURATION,
        ease: EASE,
        clearProps: CLEAR_TRANSFORM,
        scrollTrigger: { trigger: el, start: SCROLL_START, once: true },
      }
    );
  });

  // Stagger groups — grids of cards, pill rows, timelines, …
  queryAll<HTMLElement>(root, "[data-anim-stagger]").forEach((group) => {
    if (inHero(group)) return;
    const variant = group.dataset.animStagger;
    if (!isAnimVariant(variant)) return;

    const children = Array.from(group.children);
    if (!children.length) return;

    const stagger = Number.parseFloat(group.dataset.stagger ?? "") || STAGGER_DEFAULT;

    gsap.fromTo(
      children,
      { ...ANIM_VARIANTS[variant] },
      {
        ...ANIM_END,
        duration: DURATION,
        ease: EASE,
        stagger,
        clearProps: CLEAR_TRANSFORM,
        scrollTrigger: { trigger: group, start: SCROLL_START, once: true },
      }
    );
  });

  // Big section headings reveal word by word behind per-word masks.
  queryAll<HTMLElement>(root, "[data-split]").forEach((el) => {
    if (inHero(el)) return;

    const split = new SplitText(el, { type: "words", mask: "words" });
    gsap.fromTo(
      split.words,
      { yPercent: 115, autoAlpha: 0 },
      {
        yPercent: 0,
        autoAlpha: 1,
        duration: 1,
        ease: "power4.out",
        stagger: 0.06,
        scrollTrigger: { trigger: el, start: SCROLL_START, once: true },
      }
    );
  });
}

/* ------------------------------------------------------------------ */
/*  Ambient glow orbs drift at different speeds for depth              */
/* ------------------------------------------------------------------ */

function setupParallax(root: HTMLElement) {
  queryAll<HTMLElement>(root, "section").forEach((section) => {
    const orbs = Array.from(section.children).filter(
      (child): child is HTMLElement =>
        child instanceof HTMLElement && child.getAttribute("aria-hidden") === "true"
    );

    orbs.forEach((orb, index) => {
      gsap.to(orb, {
        yPercent: index % 2 === 0 ? 16 : -12,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2,
        },
      });
    });
  });
}

/* ------------------------------------------------------------------ */
/*  Public hook                                                        */
/* ------------------------------------------------------------------ */

/**
 * Wires every GSAP + ScrollTrigger animation inside `rootRef`'s element:
 * the hero entrance timeline, `[data-anim]` / `[data-anim-stagger]` scroll
 * reveals, `[data-split]` word cascades, and glow-orb parallax.
 *
 * All motion lives behind `(prefers-reduced-motion: no-preference)`, so
 * users who prefer reduced motion get the static page with no hidden
 * initial states. Everything is reverted on unmount.
 */
export function useGsapAnimations(rootRef: RefObject<HTMLElement | null>) {
  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    let alive = true;
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        playHeroEntrance(root);
        setupScrollReveals(root);
        setupParallax(root);
      });
    }, root);

    // Trigger positions can shift once fonts and images finish loading.
    const refresh = () => {
      if (alive) ScrollTrigger.refresh();
    };
    window.addEventListener("load", refresh);
    if (typeof document !== "undefined" && "fonts" in document) {
      document.fonts.ready.then(refresh).catch(() => undefined);
    }

    return () => {
      alive = false;
      window.removeEventListener("load", refresh);
      mm.revert();
      ctx.revert();
    };
  }, [rootRef]);
}
