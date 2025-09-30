import type { VercelRequest, VercelResponse } from "@vercel/node";
import { recordRoutineCompletion } from "../_lib/db";

type RoutinePayload = {
  userId?: string;
  completedAt?: string;
  habitsCompleted?: string[];
};

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const payload: RoutinePayload = typeof req.body === "string" ? JSON.parse(req.body) : req.body;

    if (!payload?.userId) {
      return res.status(400).json({ error: "userId is required" });
    }

    const progress = await recordRoutineCompletion({
      userId: payload.userId,
      completedAt: payload.completedAt,
      habitsCompleted: Array.isArray(payload.habitsCompleted) ? payload.habitsCompleted : undefined,
    });

    return res.status(200).json({ progress });
  } catch (error) {
    console.error("routine completion error", error);
    return res.status(500).json({ error: "Failed to update routine progress" });
  }
}
