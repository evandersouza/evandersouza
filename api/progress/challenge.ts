import type { VercelRequest, VercelResponse } from "@vercel/node";
import { recordChallengeCompletion } from "../_lib/db";

type ChallengePayload = {
  userId?: string;
  completedAt?: string;
  day?: number;
};

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const payload: ChallengePayload = typeof req.body === "string" ? JSON.parse(req.body) : req.body;

    if (!payload?.userId) {
      return res.status(400).json({ error: "userId is required" });
    }

    const progress = await recordChallengeCompletion({
      userId: payload.userId,
      completedAt: payload.completedAt,
      day: payload.day,
    });

    return res.status(200).json({ progress });
  } catch (error) {
    console.error("challenge completion error", error);
    return res.status(500).json({ error: "Failed to update challenge progress" });
  }
}
