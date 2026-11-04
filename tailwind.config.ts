import type { Config } from "tailwindcss";
export default { content:["./app/**/*.tsx","./components/**/*.tsx"],
 theme:{extend:{colors:{bone:"#EDE8DF",char:"#1B1B1A",clay:"#B5835A",ash:"#8A857C"},
 fontFamily:{display:["var(--font-display)","serif"],sans:["var(--font-sans)","system-ui"]}}},plugins:[]} satisfies Config;
