import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function NotFound() {
  return <><SiteHeader /><main className="shell flex min-h-[60vh] items-center py-20"><div><p className="eyebrow">404</p><h1 className="mt-3 text-5xl font-bold tracking-tight md:text-7xl">Nothing useful here.</h1><p className="prose mt-6 max-w-lg">The page may have moved, or the link may be incomplete. The useful routes are still close by.</p><div className="mt-8 flex flex-wrap gap-3"><Link className="button" href="/">Go home</Link><Link className="button button-quiet" href="/services">Browse services</Link></div></div></main><SiteFooter /></>;
}
