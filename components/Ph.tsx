export default function Ph({ children="add in data/site.ts" }:{children?:React.ReactNode}) {
  return <span className="inline-block border border-dashed border-ash/60 text-ash text-xs px-2 py-1 rounded">{children}</span>;
}
