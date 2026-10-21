import { site } from "@/lib/site";

const FIELDS: Record<string, string> = {
  firstName: "First name",
  lastName: "Last name",
  email: "Email",
  leader: "Retreat leader",
  startDate: "Start date",
  duration: "Duration",
  groupSize: "Group size",
  retreatType: "Type of retreat",
  stayType: "Type of stay",
  message: "Question",
};

const escape = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

export async function POST(request: Request) {
  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return Response.json({ error: "Invalid body" }, { status: 400 });
  }

  const clean = Object.fromEntries(
    Object.keys(FIELDS).map((k) => [k, typeof data[k] === "string" ? (data[k] as string).trim().slice(0, 2000) : ""]),
  );

  if (!clean.firstName || !clean.lastName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean.email)) {
    return Response.json({ error: "Missing required fields" }, { status: 422 });
  }

  // Delivery via Resend when configured (RESEND_API_KEY, optional ENQUIRY_TO / ENQUIRY_FROM).
  // Without a key the client falls back to opening the visitor's mail app.
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return Response.json({ delivered: false });

  const rows = Object.entries(FIELDS)
    .filter(([k]) => clean[k])
    .map(([k, l]) => `<tr><td style="padding:4px 12px 4px 0;color:#666">${l}</td><td>${escape(clean[k])}</td></tr>`)
    .join("");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.ENQUIRY_FROM ?? `Bingin Retreat <noreply@binginretreat.com>`,
      to: [process.env.ENQUIRY_TO ?? site.email],
      reply_to: clean.email,
      subject: `Retreat enquiry — ${clean.firstName} ${clean.lastName}`,
      html: `<table style="font-family:sans-serif;font-size:14px">${rows}</table>`,
    }),
  });

  if (!res.ok) return Response.json({ error: "Delivery failed" }, { status: 502 });
  return Response.json({ delivered: true });
}
