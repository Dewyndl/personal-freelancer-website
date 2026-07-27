import { Pool } from "pg";

export type LeadRecord = {
  name: string; email: string; phone?: string; serviceSlug?: string; message: string;
  budget?: string; deadline?: string; attachmentUrl?: string; source: string;
};

let pool: Pool | undefined;
function database() {
  if (!process.env.DATABASE_URL) return undefined;
  pool ??= new Pool({ connectionString: process.env.DATABASE_URL, max: 3, ssl: process.env.NODE_ENV === "production" ? { rejectUnauthorized: false } : undefined });
  return pool;
}

export async function saveLead(lead: LeadRecord) {
  const db = database();
  if (!db) throw new Error("Lead storage is not configured.");
  const result = await db.query<{ id: string }>(`INSERT INTO leads (name, email, phone, service_slug, message, budget, deadline, attachment_url, source)
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING id`, [lead.name, lead.email, lead.phone ?? null, lead.serviceSlug ?? null, lead.message, lead.budget ?? null, lead.deadline ?? null, lead.attachmentUrl ?? null, lead.source]);
  return result.rows[0].id;
}

export async function listLeads() {
  const db = database();
  if (!db) return [];
  const result = await db.query<{ id: string; name: string; email: string; service_slug: string | null; message: string; status: string; created_at: Date }>("SELECT id, name, email, service_slug, message, status, created_at FROM leads ORDER BY created_at DESC LIMIT 100");
  return result.rows;
}

export async function updateLeadStatus(id: string, status: "new" | "contacted" | "qualified" | "won" | "archived") {
  const db = database();
  if (!db) throw new Error("Lead storage is not configured.");
  await db.query("UPDATE leads SET status = $1 WHERE id = $2", [status, id]);
}

export async function notifyLead(lead: LeadRecord, id: string) {
  if (!process.env.LEAD_WEBHOOK_URL) return;
  const response = await fetch(process.env.LEAD_WEBHOOK_URL, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ type: "new_lead", id, lead }), signal: AbortSignal.timeout(8_000) });
  if (!response.ok) throw new Error(`Lead notification failed with ${response.status}.`);
}
