import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { LeadTable } from "@/components/lead-table";
import { listLeads } from "@/lib/leads";
export const dynamic = "force-dynamic";
export default async function AdminPage() { const leads = await listLeads(); const serializedLeads = leads.map(lead => ({ ...lead, created_at: lead.created_at.toISOString() })); return <><SiteHeader /><main className="shell py-16"><p className="eyebrow">Private</p><h1 className="mt-3 text-4xl font-bold tracking-tight">Incoming briefs</h1>{leads.length === 0 ? <p className="prose mt-10">No briefs yet, or the database is not configured.</p> : <div className="mt-10"><LeadTable initialLeads={serializedLeads} /></div>}</main><SiteFooter /></>; }
