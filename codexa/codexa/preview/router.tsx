// Stands in for next/link and next/navigation, so the same screens run in one HTML file.
import { useEffect, useMemo, useState, type AnchorHTMLAttributes } from "react";
const toHash = (p: string) => (p === "/" ? "#home" : "#" + p.split("?")[0].slice(1).replaceAll("/", "--"));
export const toPath = () => { const h = location.hash.slice(1); return !h || h === "home" ? "/" : "/" + h.replaceAll("--", "/"); };
export default function Link({ href, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) { return <a href={toHash(href)} {...rest} />; }
export function usePathname() {
  const [p, set] = useState(toPath);
  useEffect(() => { const on = () => set(toPath()); addEventListener("hashchange", on); return () => removeEventListener("hashchange", on); }, []);
  return p;
}
export const useRouter = () => useMemo(() => ({ push: (p: string) => { location.hash = toHash(p); }, replace: (p: string) => { location.hash = toHash(p); } }), []);
