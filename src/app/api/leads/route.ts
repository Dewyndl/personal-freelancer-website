import { NextResponse } from "next/server";
import { z } from "zod";
import { notifyLead, saveLead } from "@/lib/leads";

const leadSchema = z.object({
  name: z.string().trim().min(2).max(120), email: z.string().trim().email().max(254), phone: z.string().trim().max(60).optional(),
  serviceSlug: z.string().trim().max(100).optional(), message: z.string().trim().min(20).max(4_000), budget: z.string().trim().max(80).optional(),
  deadline: z.string().trim().max(80).optional(), attachmentUrl: z.string().trim().url().max(2_000).optional().or(z.literal("")),
  consent: z.literal(true), company: z.string().max(0).optional()
});
const windows = new Map<string, { count: number; resetAt: number }>();
function allowed(request: Request) { const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown"; const now = Date.now(); const entry = windows.get(ip); if (!entry || entry.resetAt < now) { windows.set(ip, { count: 1, resetAt: now + 60_000 }); return true; } entry.count += 1; return entry.count <= 4; }

export async function POST(request: Request) {
  if (!allowed(request)) return NextResponse.json({ error: "Please wait a moment before trying again." }, { status: 429 });
  const parsed = leadSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Please check the required fields and try again." }, { status: 400 });
  if (parsed.data.company) return NextResponse.json({ ok: true });
  const { consent: _consent, company: _company, attachmentUrl, ...lead } = parsed.data;
  try {
    const savedLead = { ...lead, attachmentUrl: attachmentUrl || undefined, source: "website" };
    const id = await saveLead(savedLead);
    try {
      await notifyLead(savedLead, id);
    } catch (error) {
      console.error("Lead notification failed after the lead was saved", error);
    }
    return NextResponse.json({ ok: true });
  }
  catch (error) { console.error("Lead submission failed", error); return NextResponse.json({ error: "Your message could not be sent right now. Please email hello@example.com instead." }, { status: 503 }); }
}
