// ALL content lives here. "" or [] = empty: the site shows a dashed placeholder. Only add true facts.
export const site = {
  name:"Amal Kakkat", short:"AI/ML Developer", role:"Engineering student · AI/ML developer · Software engineer",
  institution:"Sree Buddha College of Engineering, Kerala, India",
  intro:"I like understanding how things work under the hood and turning ideas into systems that run. Currently building a decentralized learning platform.",
  github:"https://github.com/iglitchfast", linkedin:"https://linkedin.com/in/amal-kakkat",
  email:"", // TODO: add your email
};
export const stats = [{ label:"Featured projects", to:5 },{ label:"Public GitHub repos", to:17 },{ label:"Domains explored", to:7 }];
export const domains = ["Anomaly detection","Adaptive learning","Privacy","Computer vision","Machine learning","Product development","Decentralized learning"];
export const work = [
  { t:"Machine learning", d:"Models from data to something that holds up outside a notebook." },
  { t:"Computer vision", d:"Pose and hand tracking with MediaPipe." },
  { t:"Privacy-first systems", d:"Learning tools that respect the learner’s data." },
  { t:"Software engineering", d:"Clean, readable code and real-world solutions." },
];
export type Project = { slug:string; title:string; tagline:string; tone:string; w:number; h:number; year:string;
  stack:string[]; stats:{k:string;v:string}[]; problem:string; approach:string; outcome:string; link:string };
const e = { year:"", stack:[], stats:[], problem:"", approach:"", outcome:"", link:"" };
export const projects: Project[] = [
 { slug:"aegis", title:"AEGIS", tagline:"Industrial chiller anomaly detection using machine learning.", tone:"#B5683F", w:84, h:290, ...e },
 { slug:"edulift", title:"EduLift", tagline:"Privacy-preserving adaptive learning platform.", tone:"#3E3A34", w:70, h:250, ...e },
 { slug:"trigr", title:"TRIGR", tagline:"Computer vision project using MediaPipe.", tone:"#8C7A5B", w:76, h:270, ...e },
 { slug:"attendx", title:"AttendX", tagline:"Intelligent attendance and leave planner.", tone:"#D9CDB8", w:66, h:235, ...e },
 { slug:"hotspot", title:"HOTSPOT", tagline:"Product development project.", tone:"#6B3B27", w:80, h:260, ...e },
];
export const achievements: { title:string; detail:string; year:string }[] = [];
export const timeline: { when:string; title:string; place:string }[] = [{ when:"Now", title:"B.Tech, engineering student", place:"Sree Buddha College of Engineering, Kerala" }];
export const leadership: { title:string; detail:string }[] = [];
export const offers = [
  { id:"hire", t:"Hire me", d:"Internships and full-time roles in AI/ML and software." },
  { id:"collab", t:"Collaborate", d:"Projects and research in ML, vision or learning tech." },
  { id:"call", t:"Intro call", d:"A short call to see if there’s a fit." },
  { id:"talk", t:"Talk / mentoring", d:"Workshops, sessions, hackathon mentoring." },
];
