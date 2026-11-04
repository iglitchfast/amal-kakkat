import "./globals.css";
import { Fraunces, Inter } from "next/font/google";
import { site } from "@/data/site";
const display = Fraunces({ subsets:["latin"], variable:"--font-display" });
const sans = Inter({ subsets:["latin"], variable:"--font-sans" });
export const metadata = { title:`${site.name} — ${site.role}`, description:`Portfolio of ${site.name}, ${site.institution}.` };
export default function Root({ children }:{children:React.ReactNode}) {
  return <html lang="en" className={`${display.variable} ${sans.variable}`}><body className="font-sans antialiased">{children}</body></html>;
}
