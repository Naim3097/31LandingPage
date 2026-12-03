/**
 * Optional take-aways for a confirmed RSVP: a phone-sized PNG pass and a calendar file.
 * Both are generated in the browser — nothing is uploaded.
 */
import { event } from "@/content/event";
import { activityTitle } from "@/content/activities";
import type { Registration } from "./types";

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

/* ---------------- calendar (.ics) ---------------- */

const icsEscape = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");

/** ISO date-time → iCalendar UTC form, e.g. 20261212T020000Z */
const icsUtc = (iso: string) => new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

export function buildIcs(reg: Registration) {
  const day = event.date.replace(/-/g, "");
  const next = new Date(`${event.date}T00:00:00Z`);
  next.setUTCDate(next.getUTCDate() + 1);
  const dayAfter = next.toISOString().slice(0, 10).replace(/-/g, "");
  const stamp = icsUtc(new Date().toISOString());
  const location = `${event.venue.name}, ${event.venue.address}`;
  const description = [
    `Registration ID: ${reg.registrationId}`,
    "Show your QR code or registration ID at check-in.",
    `Directions: ${event.venue.mapUrl}`,
    event.website,
  ].join("\n");
  // Timed event when the opening hours are known, otherwise all day
  const start = event.startsAt ? `DTSTART:${icsUtc(event.startsAt)}` : `DTSTART;VALUE=DATE:${day}`;
  const end = event.endsAt ? `DTEND:${icsUtc(event.endsAt)}` : `DTEND;VALUE=DATE:${dayAfter}`;

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//31 Cafe and Collectibles//Launch Day//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${reg.registrationId}@31collectibles.com`,
    `DTSTAMP:${stamp}`,
    start,
    end,
    `SUMMARY:${icsEscape(event.name)}`,
    `DESCRIPTION:${icsEscape(description)}`,
    `LOCATION:${icsEscape(location)}`,
    `URL:${event.website}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ]
    .filter(Boolean)
    .join("\r\n");
}

export function downloadIcs(reg: Registration) {
  downloadBlob(new Blob([buildIcs(reg)], { type: "text/calendar;charset=utf-8" }), "31-launch-day.ics");
}

/* ---------------- PNG pass ---------------- */

function fontVar(name: string, fallback: string) {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return v || fallback;
}

function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number) {
  const words = text.split(" ");
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** 1080×1920 (phone wallpaper ratio) so it saves nicely to a camera roll. */
export async function renderPassPng(reg: Registration): Promise<Blob> {
  const QR = await import("qrcode");
  const W = 1080;
  const H = 1920;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas not supported");

  const display = fontVar("--font-archivo", "'Arial Black', sans-serif");
  const body = fontVar("--font-figtree", "Arial, sans-serif");
  await Promise.allSettled([
    document.fonts.load(`800 96px ${display}`),
    document.fonts.load(`700 40px ${body}`),
    document.fonts.load(`500 40px ${body}`),
  ]);

  // Background: page ink with a soft brand light, matching the site
  ctx.fillStyle = "#05060f";
  ctx.fillRect(0, 0, W, H);
  const light = ctx.createRadialGradient(W * 0.9, 120, 0, W * 0.9, 120, 900);
  light.addColorStop(0, "rgba(124,58,237,0.30)");
  light.addColorStop(1, "rgba(124,58,237,0)");
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, W, H);

  const pad = 88;
  ctx.textBaseline = "alphabetic";

  // Brand
  ctx.fillStyle = "#f9b809";
  ctx.font = `800 104px ${display}`;
  ctx.fillText("31", pad, 212);
  ctx.fillStyle = "#ffffff";
  ctx.font = `800 30px ${display}`;
  ctx.fillText("CAFE & COLLECTIBLES", pad + 150, 166);
  ctx.fillStyle = "rgba(255,255,255,0.55)";
  ctx.font = `600 28px ${body}`;
  ctx.fillText("31collectibles.com", pad + 150, 208);

  // Event
  ctx.fillStyle = "#ffffff";
  ctx.font = `800 132px ${display}`;
  ctx.fillText("LAUNCH DAY", pad, 440);
  ctx.fillStyle = "#f9b809";
  ctx.font = `800 92px ${display}`;
  ctx.fillText(event.dateDisplay, pad, 550);
  ctx.fillStyle = "rgba(255,255,255,0.75)";
  ctx.font = `600 34px ${body}`;
  ctx.fillText(`${event.dateLong}${event.hours ? `, ${event.hours}` : ""}`, pad, 612);
  ctx.fillStyle = "rgba(255,255,255,0.55)";
  ctx.font = `500 30px ${body}`;
  ctx.fillText(event.venue.short, pad, 658);

  // White pass card
  const cardX = pad;
  const cardY = 712;
  const cardW = W - pad * 2;
  const cardH = 990;
  roundRect(ctx, cardX, cardY, cardW, cardH, 36);
  ctx.fillStyle = "#ffffff";
  ctx.fill();

  const qrSize = 500;
  const qrCanvas = document.createElement("canvas");
  await QR.toCanvas(qrCanvas, reg.qrPayload, {
    errorCorrectionLevel: "M",
    margin: 1,
    width: qrSize,
    color: { dark: "#05060f", light: "#ffffff" },
  });
  ctx.drawImage(qrCanvas, (W - qrSize) / 2, cardY + 60, qrSize, qrSize);

  ctx.textAlign = "center";
  ctx.fillStyle = "#6a7090";
  ctx.font = `600 28px ${body}`;
  ctx.fillText("Registration ID", W / 2, cardY + 630);
  ctx.fillStyle = "#05060f";
  ctx.font = `800 78px ${display}`;
  ctx.fillText(reg.registrationId, W / 2, cardY + 712);

  ctx.fillStyle = "#1c274c";
  ctx.font = `700 40px ${body}`;
  const name = reg.fullName.length > 32 ? `${reg.fullName.slice(0, 31)}…` : reg.fullName;
  ctx.fillText(name, W / 2, cardY + 790);

  ctx.fillStyle = "#4b5275";
  ctx.font = `500 30px ${body}`;
  const acts = reg.activityIds.length ? reg.activityIds.map(activityTitle).join(", ") : "No activities selected, just attending";
  wrapLines(ctx, acts, cardW - 140)
    .slice(0, 2)
    .forEach((line, i) => ctx.fillText(line, W / 2, cardY + 850 + i * 42));

  ctx.fillStyle = "#1c274c";
  ctx.font = `700 30px ${body}`;
  ctx.fillText(reg.luckyDrawEligible ? "Lucky draw: eligible, 1 entry" : "Lucky draw: not eligible", W / 2, cardY + 950);

  // Footer
  ctx.fillStyle = "rgba(255,255,255,0.85)";
  ctx.font = `600 32px ${body}`;
  ctx.fillText("Show this QR code or your registration ID at check-in.", W / 2, 1790);
  ctx.fillStyle = "rgba(255,255,255,0.5)";
  ctx.font = `500 26px ${body}`;
  ctx.fillText("Proof of RSVP. Not an entry ticket. No printing needed.", W / 2, 1838);

  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Could not create image"))), "image/png"),
  );
}
