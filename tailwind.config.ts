import type { Config } from "tailwindcss";
export default { content:["./app/**/*.tsx","./components/**/*.tsx"],
 theme:{extend:{colors:{bone:"#EFE9DE",char:"#1C1B19",clay:"#B5683F",sand:"#D9CDB8",ash:"#7D776C"},
 fontFamily:{display:["var(--font-display)","serif"],sans:["var(--font-sans)","system-ui"]}}},plugins:[]} satisfies Config;
