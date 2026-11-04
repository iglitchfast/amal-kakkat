import Hero from "@/components/Hero"; import Reveal from "@/components/Reveal"; import Counter from "@/components/Counter";
import Bookshelf from "@/components/Bookshelf"; import { Github, Linkedin, Mail } from "lucide-react";
import { site, projects, skills, achievements, timeline, leadership } from "@/data/site";
const Sec = ({id,title,children}:{id?:string;title:string;children:React.ReactNode}) =>
  <section id={id} className="px-5 md:px-12 py-24 border-t border-ash/20"><Reveal>
    <h2 className="font-display text-[clamp(2.5rem,8vw,6rem)] leading-none mb-10">{title}</h2>{children}</Reveal></section>;
const Empty = () => <p className="text-ash">Add entries in <code>data/site.ts</code>.</p>;
export default function Page() {
  const links = [[site.github,"GitHub",Github],[site.linkedin,"LinkedIn",Linkedin],[site.email&&`mailto:${site.email}`,"Email",Mail]] as const;
  return (<main>
    <Hero/>
    <Sec id="about" title="About">
      <p className="max-w-2xl text-xl">{site.intro}</p>
      <dl className="mt-12 grid grid-cols-2 gap-8"><div><dt className="text-ash">Projects showcased</dt><dd className="font-display text-7xl"><Counter to={projects.length}/></dd></div>
      <div><dt className="text-ash">Skills listed</dt><dd className="font-display text-7xl"><Counter to={skills.length}/></dd></div></dl>
    </Sec>
    <Sec title="Interests & skills"><ul className="flex flex-wrap gap-3">{skills.map(s=><li key={s} className="border border-ash/40 px-4 py-2 rounded-full">{s}</li>)}</ul></Sec>
    <Sec title="Achievements">{achievements.length?<ul className="space-y-4">{achievements.map(a=><li key={a.title}><b>{a.title}</b> {a.year&&<span className="text-ash">· {a.year}</span>}<p className="text-ash">{a.detail}</p></li>)}</ul>:<Empty/>}</Sec>
    <Sec id="work" title="Work"><Bookshelf/></Sec>
    <Sec title="Timeline"><ol className="border-l border-clay/60 pl-6 space-y-8">{timeline.map(t=><li key={t.title}><span className="text-clay text-sm">{t.when}</span><h3 className="text-2xl font-display">{t.title}</h3><p className="text-ash">{t.place} {t.detail}</p></li>)}</ol></Sec>
    <Sec title="Leadership">{leadership.length?<ul className="space-y-4">{leadership.map(l=><li key={l.title}><b>{l.title}</b><p className="text-ash">{l.detail}</p></li>)}</ul>:<Empty/>}</Sec>
    <section id="contact" className="px-5 md:px-12 py-32 border-t border-ash/20"><Reveal>
      <h2 className="font-display text-[clamp(3rem,14vw,12rem)] leading-[.9]">Let’s <span className="text-clay">talk</span></h2>
      <ul className="mt-10 flex flex-wrap gap-4">{links.map(([h,l,I])=>h?<li key={l}><a href={h} className="flex gap-2 items-center border border-ash/40 px-5 py-3 rounded-full hover:border-clay hover:text-clay"><I size={18}/>{l}</a></li>:null)}</ul>
    </Reveal></section>
  </main>);
}
