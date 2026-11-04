import Link from "next/link"; import { notFound } from "next/navigation"; import { projects } from "@/data/site"; import Ph from "@/components/Ph";
export const generateStaticParams = () => projects.map(p=>({ slug:p.slug }));
export default function Case({ params }:{params:{slug:string}}) {
  const p = projects.find(x=>x.slug===params.slug); if(!p) notFound();
  const S = ({t,v}:{t:string;v:string}) => <section className="border-t border-char/20 py-8"><h2 className="text-xs uppercase tracking-widest text-clay mb-3">{t}</h2>{v?<p className="text-lg max-w-2xl">{v}</p>:<Ph>{t.toLowerCase()}</Ph>}</section>;
  return (<main className="px-5 md:px-12 py-10 min-h-screen">
    <Link href="/#work" className="text-ash hover:text-clay">← Back to the shelf</Link>
    <h1 style={{color:p.tone==="#D9CDB8"?"#1C1B19":p.tone}} className="font-display text-[clamp(4rem,16vw,13rem)] leading-[.85] mt-10">{p.title}</h1>
    <p className="font-display text-2xl md:text-3xl max-w-2xl mt-6 mb-14">{p.tagline}</p>
    <S t="Problem" v={p.problem}/><S t="Approach" v={p.approach}/><S t="Outcome" v={p.outcome}/>
    <section className="border-t border-char/20 py-8"><h2 className="text-xs uppercase tracking-widest text-clay mb-3">Stack</h2>
      <div className="flex gap-2 flex-wrap">{p.stack.length?p.stack.map(s=><span key={s} className="border border-char/30 px-3 py-1 rounded-full text-sm">{s}</span>):<Ph>stack</Ph>}</div></section>
  </main>);
}
