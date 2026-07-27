import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { services } from "@/lib/content";

export const metadata: Metadata = { title: "Services", description: "Focused product engineering services for teams that need to ship." };
export default function ServicesPage() { return <><SiteHeader /><main id="main-content" className="shell pb-24 pt-16"><p className="eyebrow">Services</p><h1 className="mt-3 max-w-3xl text-5xl font-bold tracking-tight md:text-7xl">Clear scopes. Serious outcomes.</h1><p className="prose mt-7 max-w-2xl">Each engagement is shaped around an actual decision or release. The result is a practical plan, less uncertainty, and a product that has a job to do.</p><div className="mt-16 grid gap-4">{services.map(service => <Link className="card grid gap-5 p-6 md:grid-cols-[1fr_2fr_auto] md:items-center" href={`/services/${service.slug}`} key={service.slug}><div><p className="text-sm text-[#d9ff6a]">{service.category}</p><h2 className="mt-2 text-2xl font-bold">{service.title}</h2></div><p className="text-sm leading-6 text-[#a59f96]">{service.summary}</p><span className="text-sm whitespace-nowrap">From ${service.startingPrice.toLocaleString()} →</span></Link>)}</div></main><SiteFooter /></>; }
