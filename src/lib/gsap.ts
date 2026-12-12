import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

/**
 * GSAP only ever runs in the browser — the server render creates no tweens,
 * ScrollTriggers, or SplitText instances — so registration is guarded.
 * Every consumer is a Client Component ('use client').
 */
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText);
}

/**
 * Shared "from" states used by the hero entrance timeline, the scroll
 * reveals, and the stagger groups, so motion stays consistent everywhere.
 * Key names are the values used in `data-anim` / `data-anim-stagger`.
 */
export const ANIM_VARIANTS = {
  "fade-up": { y: 48, autoAlpha: 0 },
  "fade-down": { y: -32, autoAlpha: 0 },
  "fade-in": { autoAlpha: 0 },
  "zoom-in": { scale: 0.93, autoAlpha: 0 },
  "slide-left": { x: -64, autoAlpha: 0 },
  "slide-right": { x: 64, autoAlpha: 0 },
  pop: { scale: 0.6, autoAlpha: 0 },
} as const;

/**
 * The resolved state every reveal animates to. Ending values are declared
 * explicitly (instead of letting `gsap.from` sample them) so a CSS
 * transition already running on the element can never be captured as the
 * "to" value — which would animate the element to itself and leave it
 * stuck at `opacity: 0`.
 */
export const ANIM_END = { x: 0, y: 0, scale: 1, autoAlpha: 1 } as const;

export type AnimVariant = keyof typeof ANIM_VARIANTS;

export function isAnimVariant(value: string | undefined): value is AnimVariant {
  return !!value && value in ANIM_VARIANTS;
}

export { gsap, ScrollTrigger, SplitText };
