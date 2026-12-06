import "server-only";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import type { StoreOutcome, Submission } from "./types";

/**
 * Local development only (NODE_ENV !== "production" and no SHEETS_WEBHOOK_URL): keeps
 * submissions in web/.data/submissions.json (git-ignored) with the sheet's rules, so the forms
 * work on localhost before the Google Sheet exists.
 * - replay: the same submissionId is already in that list → "replayed"
 * - duplicate: the same mobile or (lower-case) email is already in that list → "duplicate"
 * - else the row is added → "created"
 * Writes are queued one at a time per process and land atomically (temp file, then rename).
 */

export type DevRow = {
  submittedAt: string;
  submissionId: string;
  name: string;
  phone: string;
  email: string;
  people?: number;
  answer?: string;
};
export type DevData = { rsvp: DevRow[]; guess: DevRow[] };

export function devStoreFile(): string {
  return path.join(process.cwd(), ".data", "submissions.json");
}

// One queue per process, shared across module reloads (dev HMR)
const QUEUE = Symbol.for("31launch.submissions.devStoreQueue");
type QueueHolder = { [QUEUE]?: Promise<unknown> };

function enqueue<T>(task: () => Promise<T>): Promise<T> {
  const holder = globalThis as QueueHolder;
  const previous = holder[QUEUE] ?? Promise.resolve();
  const run = previous.then(task, task);
  holder[QUEUE] = run.catch(() => undefined);
  return run;
}

export function saveToDevStore(submission: Submission, file: string = devStoreFile()): Promise<StoreOutcome> {
  return enqueue(async () => {
    const data = await load(file);
    const rows = data[submission.kind];
    if (rows.some((row) => row.submissionId === submission.submissionId)) return { ok: true, result: "replayed" };
    const email = submission.email.toLowerCase();
    const phone = digits(submission.phone);
    if (rows.some((row) => digits(row.phone) === phone || row.email.toLowerCase() === email)) {
      return { ok: true, result: "duplicate" };
    }
    const row: DevRow = {
      submittedAt: new Date().toISOString(),
      submissionId: submission.submissionId,
      name: submission.name,
      phone: submission.phone,
      email: submission.email,
      ...(submission.kind === "rsvp" ? { people: submission.people } : { answer: submission.answer }),
    };
    rows.push(row);
    await save(file, data);
    return { ok: true, result: "created" };
  });
}

/** Everything in the dev store (for local checks) */
export function readDevStore(file: string = devStoreFile()): Promise<DevData> {
  return enqueue(() => load(file));
}

function digits(phone: string): string {
  return phone.replace(/\D/g, "");
}

async function load(file: string): Promise<DevData> {
  let text: string;
  try {
    text = await readFile(file, "utf8");
  } catch (error) {
    if (errorCode(error) === "ENOENT") return { rsvp: [], guess: [] };
    throw error;
  }
  try {
    const parsed = JSON.parse(text) as Partial<DevData>;
    return {
      rsvp: Array.isArray(parsed.rsvp) ? parsed.rsvp : [],
      guess: Array.isArray(parsed.guess) ? parsed.guess : [],
    };
  } catch {
    // Keep the unreadable file for a look, and start a fresh one
    const aside = `${file}.unreadable-${Date.now()}`;
    await rename(file, aside);
    console.warn(`[submissions] dev store was not valid JSON; moved it to ${path.basename(aside)}`);
    return { rsvp: [], guess: [] };
  }
}

async function save(file: string, data: DevData): Promise<void> {
  await mkdir(path.dirname(file), { recursive: true });
  const temp = `${file}.${process.pid}.${Date.now()}.tmp`;
  await writeFile(temp, `${JSON.stringify(data, null, 2)}\n`, "utf8");
  // Windows (and OneDrive) can hold the target for a moment: retry the rename briefly
  for (let attempt = 1; ; attempt++) {
    try {
      await rename(temp, file);
      return;
    } catch (error) {
      const code = errorCode(error);
      if (attempt >= 8 || (code !== "EPERM" && code !== "EBUSY" && code !== "EACCES")) throw error;
      await new Promise((resolve) => setTimeout(resolve, 25 * attempt));
    }
  }
}

function errorCode(error: unknown): string | undefined {
  return typeof error === "object" && error !== null && "code" in error ? String(error.code) : undefined;
}
