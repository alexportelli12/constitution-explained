/**
 * Three small scripts that must run while the page is being parsed, before the
 * first paint. Everything else waits until somebody clicks.
 */

/** Uses the saved colour theme, and names the right key for the shortcut. */
export const THEME_SCRIPT = `try{const t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch{}if(navigator.platform.startsWith("Mac"))document.documentElement.dataset.mac=""`;

/** Picks the level from an old "?level=" link, or the one used last time. */
export const LEVEL_SCRIPT = `{let saved;try{saved=localStorage.getItem("level")}catch{}const asked=new URLSearchParams(location.search).get("level");for(const value of[asked,saved]){const option=[...document.querySelectorAll("input[name=level]")].find(i=>i.value===value);if(option){option.checked=true;break}}}`;

/** Brings the current article into view in a long list of contents. */
export const CONTENTS_SCRIPT = `{const here=document.querySelector(".sidebar [aria-current=page]"),list=here?.closest(".sidebar");if(list&&here.offsetTop+here.offsetHeight>list.clientHeight)list.scrollTop=here.offsetTop-list.clientHeight/2}`;

/** Pages in the site are fetched ahead when a link is about to be used. */
export const SPECULATION_RULES = JSON.stringify({
  prerender: [
    {
      where: {
        and: [{ href_matches: "/*" }, { not: { href_matches: "/*.*" } }],
      },
      eagerness: "moderate",
    },
  ],
});
