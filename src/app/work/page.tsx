import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { caseStudies } from "@/lib/content";
export const metadata: Metadata = { title: "Selected work", description: "Case studies from focused product and web engagements." };
export default function WorkPage() { return <><SiteHeader /><main id="main-content" className="shell pb-24 pt-16"><p className="eyebrow">Selected work</p><h1 className="mt-3 text-5xl font-bold tracking-tight md:text-7xl">The work behind the outcome.</h1><div className="mt-16 grid gap-4 md:grid-cols-2">{caseStudies.map(item => <Link className="card p-7" href={`/work/${item.slug}`} key={item.slug}><p className="text-sm text-[#d9ff6a]">{item.services.join(" / ")}</p><h2 className="mt-20 text-2xl font-bold">{item.title}</h2><p className="mt-3 text-sm leading-6 text-[#a59f96]">{item.problem}</p><span className="mt-7 inline-block text-sm">View case →</span></Link>)}</div></main><SiteFooter /></>; }
