import type { VercelRequest, VercelResponse } from "@vercel/node";
import { compare } from "bcryptjs";
import { buildPublicUser, findUserByEmail } from "../_lib/db";

type LoginPayload = {
  email?: string;
  password?: string;
};

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const payload: LoginPayload = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
    if (!payload?.email || !payload?.password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    const userRow = await findUserByEmail(payload.email.trim().toLowerCase());
    if (!userRow) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const ok = await compare(payload.password, userRow.password_hash);
    if (!ok) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const user = await buildPublicUser(userRow);
    return res.status(200).json({ user });
  } catch (error) {
    console.error("login error", error);
    return res.status(500).json({ error: "Failed to login" });
  }
}
