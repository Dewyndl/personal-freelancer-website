import Link from "next/link";
import { site } from "@/lib/content";

export function SiteFooter() {
  return <footer className="shell flex flex-wrap items-center justify-between gap-4 border-t border-white/10 py-8 text-sm text-[#a59f96]"><span>© {new Date().getFullYear()} {site.name}</span><div className="flex gap-5"><Link href="/services">Services</Link><Link href="/work">Selected work</Link><a href={`mailto:${site.email}`}>{site.email}</a></div></footer>;
}
