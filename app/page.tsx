import Hero from "@/components/Hero"; import Reveal from "@/components/Reveal"; import Counter from "@/components/Counter";
import Marquee from "@/components/Marquee"; import Bookshelf from "@/components/Bookshelf"; import Contact from "@/components/Contact"; import Ph from "@/components/Ph";
import { site, stats, domains, work, achievements, timeline, leadership } from "@/data/site";
const Sec = ({id,title,dark,children}:{id?:string;title:string;dark?:boolean;children:React.ReactNode}) =>
  <section id={id} className={`px-5 md:px-12 py-24 md:py-32 ${dark?"bg-char text-bone":""}`}><Reveal>
    <h2 className="font-display text-[clamp(3rem,10vw,8rem)] leading-[.9] tracking-tight mb-12">{title}</h2>{children}</Reveal></section>;
export default function Page() {
  return (<main>
    <Hero/>
    <Sec id="about" title="Hello, I’m Amal.">
      <p className="max-w-2xl text-xl md:text-2xl">{site.intro}</p>
      <dl className="mt-16 grid sm:grid-cols-3 gap-10">{stats.map(s=><div key={s.label} className="border-t border-char pt-4">
        <dd className="font-display text-[clamp(4rem,9vw,7rem)] leading-none"><Counter to={s.to}/>+</dd><dt className="text-ash mt-2">{s.label}</dt></div>)}</dl>
    </Sec>
    <Marquee items={domains}/>
    <Sec title="What I work on"><ul className="grid md:grid-cols-2 gap-x-12">{work.map(w=><li key={w.t} className="border-t border-char/20 py-6"><h3 className="font-display text-3xl">{w.t}</h3><p className="text-ash mt-1">{w.d}</p></li>)}</ul></Sec>
    <Sec id="work" title="Projects"><p className="text-ash mb-4 max-w-md">Every book on this shelf is a project. Click one to pull it out.</p><Bookshelf/></Sec>
    <Marquee items={domains.slice().reverse()} rev/>
    <Sec title="Hackathons & wins" dark>{achievements.length?<ul className="space-y-6">{achievements.map(a=><li key={a.title}><h3 className="font-display text-3xl">{a.title} <span className="text-sand text-base">{a.year}</span></h3><p className="text-sand">{a.detail}</p></li>)}</ul>:<Ph>achievements: add real ones in data/site.ts</Ph>}</Sec>
    <Sec title="Experience & education"><ol className="border-l-2 border-clay pl-8 space-y-10">{timeline.map(t=><li key={t.title}><span className="text-clay text-sm uppercase tracking-widest">{t.when}</span><h3 className="font-display text-4xl">{t.title}</h3><p className="text-ash">{t.place}</p></li>)}</ol></Sec>
    <Sec title="Leadership & community">{leadership.length?<ul className="space-y-6">{leadership.map(l=><li key={l.title}><h3 className="font-display text-3xl">{l.title}</h3><p className="text-ash">{l.detail}</p></li>)}</ul>:<Ph>leadership & community: add in data/site.ts</Ph>}</Sec>
    <Sec id="contact" title="Let’s talk." dark><Contact/></Sec>
  </main>);
}
