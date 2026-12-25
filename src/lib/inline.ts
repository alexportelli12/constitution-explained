/**
 * Four small scripts that must run while the page is being parsed, before the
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

/**
 * Lets one chapter picture travel from page to page: the one that was pressed,
 * or the one of the chapter just left. Both pages work it out from the two
 * addresses. Naming every picture would send its neighbours flying as well.
 */
export const TRAVEL_SCRIPT = `{let pressed;addEventListener("click",e=>{pressed=e.target.closest?.("a")},true);const root=document.documentElement,chapter=url=>url&&/^\\/chapters\\/(\\w+)/.exec(new URL(url).pathname)?.[1],clear=()=>{delete root.dataset.arriving;document.querySelector("[data-moving]")?.removeAttribute("data-moving")},choose=(from,to)=>{clear();const seen=[...document.querySelectorAll("[data-travels]")].filter(i=>{const r=i.getBoundingClientRect();return r.width&&r.bottom>0&&r.right>0&&r.top<innerHeight&&r.left<innerWidth}),asked=[chapter(to),chapter(from)].filter(Boolean);for(const id of asked){const same=seen.filter(i=>i.dataset.travels===id),one=same.find(i=>pressed?.contains(i))??same[0];if(one){one.dataset.moving="";return true}}if(!asked.length&&seen.length===1)seen[0].dataset.moving=""};addEventListener("pageswap",e=>{if(e.viewTransition)choose(location.href,e.activation?.entry?.url)});addEventListener("pagereveal",e=>{clear();if(!e.viewTransition)return;if(choose(window.navigation?.activation?.from?.url??document.referrer,location.href))root.dataset.arriving=""})}`;
