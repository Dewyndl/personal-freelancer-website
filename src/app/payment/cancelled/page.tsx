import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
export const metadata: Metadata = { title: "Checkout cancelled", robots: { index: false, follow: false } };
export default function PaymentCancelledPage() { return <><SiteHeader /><main className="shell flex min-h-[60vh] items-center py-20"><div className="max-w-2xl"><p className="eyebrow">No payment taken</p><h1 className="mt-3 text-5xl font-bold tracking-tight md:text-7xl">Checkout is still open.</h1><p className="prose mt-6">Nothing has been charged. If the scope needs a little adjustment before you decide, send a short note and we’ll make the next step clear.</p><Link className="button mt-8" href="/brief">Ask about the scope</Link></div></main><SiteFooter /></>; }
