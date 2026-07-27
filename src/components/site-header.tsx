import Link from "next/link";
import { site } from "@/lib/content";

export function SiteHeader() {
  return <header className="shell flex items-center justify-between py-6"><Link href="/" className="font-bold tracking-tight">{site.name}<span className="text-[#d9ff6a]">.</span></Link><nav className="flex items-center gap-4 text-sm text-[#a59f96]"><Link href="/services">Services</Link><Link href="/work">Work</Link><Link href="/brief" className="button px-4 py-2 text-sm">Start a project</Link></nav></header>;
}
