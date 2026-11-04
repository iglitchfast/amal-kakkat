export default function Marquee({ items, rev=false }:{items:string[];rev?:boolean}) {
  const row = [...items,...items,...items,...items];
  return <div className="overflow-hidden border-y border-char/15 py-4" aria-hidden="true">
    <div className={`marq ${rev?"rev":""} flex w-max gap-8 font-display text-3xl md:text-5xl whitespace-nowrap`}>
      {row.map((t,i)=><span key={i} className="flex gap-8">{t}<span className="text-clay">✺</span></span>)}</div></div>;
}
