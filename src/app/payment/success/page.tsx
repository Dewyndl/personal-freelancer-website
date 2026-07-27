import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
export const metadata: Metadata = { title: "Payment received", robots: { index: false, follow: false } };
export default function PaymentSuccessPage() { return <><SiteHeader /><main className="shell flex min-h-[60vh] items-center py-20"><div className="max-w-2xl"><p className="eyebrow">Payment received</p><h1 className="mt-3 text-5xl font-bold tracking-tight md:text-7xl">You’re booked in.</h1><p className="prose mt-6">Thanks for your order. I’ll confirm the next practical step by email once the payment provider has completed its confirmation.</p><Link className="button mt-8" href="/work">See selected work</Link></div></main><SiteFooter /></>; }
