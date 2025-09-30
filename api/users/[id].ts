import type { VercelRequest, VercelResponse } from "@vercel/node";
import { buildPublicUser, findUserById, updateUserById } from "../_lib/db";

type UpdatePayload = {
  name?: string;
  language?: string;
  photoDataUrl?: string | null;
  preferences?: Record<string, unknown>;
};

const getId = (req: VercelRequest) => {
  const { id } = req.query;
  if (Array.isArray(id)) return id[0];
  return id;
};

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const id = getId(req);

  if (!id) {
    return res.status(400).json({ error: "User id is required" });
  }

  if (req.method === "GET") {
    try {
      const userRow = await findUserById(id);
      if (!userRow) {
        return res.status(404).json({ error: "User not found" });
      }
      const user = await buildPublicUser(userRow);
      return res.status(200).json({ user });
    } catch (error) {
      console.error("get user error", error);
      return res.status(500).json({ error: "Failed to load user" });
    }
  }

  if (req.method === "PUT") {
    try {
      const payload: UpdatePayload = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
      const updatedRow = await updateUserById(id, {
        name: payload?.name,
        language: payload?.language,
        photoDataUrl: payload?.photoDataUrl ?? undefined,
        preferences: payload?.preferences,
      });

      if (!updatedRow) {
        return res.status(404).json({ error: "User not found" });
      }

      const user = await buildPublicUser(updatedRow);
      return res.status(200).json({ user });
    } catch (error) {
      console.error("update user error", error);
      return res.status(500).json({ error: "Failed to update user" });
    }
  }

  res.setHeader("Allow", "GET, PUT");
  return res.status(405).json({ error: "Method not allowed" });
}
