import { NextResponse } from "next/server";
import { z } from "zod";
import { updateLeadStatus } from "@/lib/leads";
const statusSchema = z.object({ status: z.enum(["new", "contacted", "qualified", "won", "archived"]) });
export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) { const parsed = statusSchema.safeParse(await request.json().catch(() => null)); if (!parsed.success) return NextResponse.json({ error: "Invalid lead status." }, { status: 400 }); try { await updateLeadStatus((await params).id, parsed.data.status); return NextResponse.json({ ok: true }); } catch (error) { console.error("Lead status update failed", error); return NextResponse.json({ error: "Could not update this lead." }, { status: 503 }); } }
