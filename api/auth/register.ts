import type { VercelRequest, VercelResponse } from "@vercel/node";
import { hash } from "bcryptjs";
import { buildPublicUser, findUserByEmail, insertUser } from "../_lib/db";

const REQUIRED_FIELDS = ["name", "email", "password", "language"] as const;

type RegisterPayload = {
  name?: string;
  email?: string;
  password?: string;
  language?: string;
  photoDataUrl?: string | null;
  preferences?: Record<string, unknown>;
};

const normalizeEmail = (email: string) => email.trim().toLowerCase();

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const payload: RegisterPayload = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
    const missing = REQUIRED_FIELDS.filter((field) => !payload?.[field]);

    if (missing.length > 0) {
      return res.status(400).json({ error: `Missing required fields: ${missing.join(", ")}` });
    }

    const email = normalizeEmail(payload.email!);

    const existing = await findUserByEmail(email);
    if (existing) {
      return res.status(409).json({ error: "Email already registered" });
    }

    const passwordHash = await hash(payload.password!, 10);

    const userRow = await insertUser({
      name: payload.name!.trim(),
      email,
      passwordHash,
      language: payload.language!,
      photoDataUrl: payload.photoDataUrl ?? null,
      preferences: payload.preferences,
    });

    const user = toPublicUser(userRow);
    return res.status(201).json({ user });
  } catch (error) {
    console.error("register error", error);
    return res.status(500).json({ error: "Failed to register user" });
  }
}
