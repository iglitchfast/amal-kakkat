// Single source of truth. Edit here; empty fields are simply not rendered.
// Only add facts that are true — nothing below is invented.
export const site = {
  name: "Amal Kakkat",
  role: "Engineering Student · AI/ML Developer · Software Engineer",
  institution: "Sree Buddha College of Engineering, Kerala, India",
  intro: "I build machine-learning and software projects, and study engineering at Sree Buddha College of Engineering, Kerala.",
  github: "https://github.com/iglitchfast",
  linkedin: "",   // TODO: add your LinkedIn URL
  email: "",      // TODO: add your email
};
export type Project = { slug:string; title:string; tagline:string; tone:string; height:number;
  problem?:string; approach?:string; stack?:string[]; outcome?:string; link?:string };
export const projects: Project[] = [
 { slug:"aegis", title:"AEGIS", tagline:"Industrial chiller anomaly detection using machine learning.", tone:"#B5835A", height:260 },
 { slug:"edulift", title:"EduLift", tagline:"Privacy-preserving adaptive learning platform.", tone:"#8A857C", height:230 },
 { slug:"trigr", title:"TRIGR", tagline:"Computer vision project using MediaPipe.", tone:"#6F5A47", height:250 },
 { slug:"attendx", title:"AttendX", tagline:"Intelligent attendance and leave planner.", tone:"#C9BFAE", height:220 },
 { slug:"hotspot", title:"HOTSPOT", tagline:"Product development project.", tone:"#4A4640", height:240 },
];
// Fill with real details (title, detail, year).
export const skills: string[] = ["Machine Learning","Computer Vision","Software Engineering","TypeScript","Python"]; // edit to match reality
export const achievements: { title:string; detail?:string; year?:string }[] = [];
export const timeline: { when:string; title:string; place?:string; detail?:string }[] = [
  { when:"Present", title:"B.Tech student", place:"Sree Buddha College of Engineering, Kerala" },
];
export const leadership: { title:string; detail?:string }[] = [];
