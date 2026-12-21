/** Shared between the intro splash (client) and the root layout (server). */
export const INTRO_SEEN_KEY = "45-intro-seen";

/** Runs before first paint: skip the splash on repeat loads and for reduced motion. */
export const INTRO_SKIP_SCRIPT = `try{if(sessionStorage.getItem("${INTRO_SEEN_KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.classList.add("intro-seen")}}catch(e){}`;
