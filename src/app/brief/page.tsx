import type { Metadata } from "next";
import { Suspense } from "react";
import { BriefForm } from "@/components/brief-form";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
export const metadata: Metadata = { title: "Start a project", description: "Send a short project brief and get a considered response." };
export default function BriefPage() { return <><SiteHeader /><main id="main-content" className="shell py-16 md:py-24"><div className="max-w-2xl"><p className="eyebrow">Start a project</p><h1 className="mt-3 text-5xl font-bold tracking-tight md:text-7xl">A few good notes are enough.</h1><p className="prose mt-6">Tell me what you are trying to accomplish. If the fit is right, I’ll come back with useful questions and a clear next step.</p></div><div className="mt-12 max-w-2xl"><Suspense><BriefForm /></Suspense></div></main><SiteFooter /></>; }
