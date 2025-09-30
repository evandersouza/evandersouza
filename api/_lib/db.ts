import { sql } from "@vercel/postgres";
import { randomUUID } from "crypto";

type Json = Record<string, unknown> | null;
type ProgressActivity = "challenge" | "routine";

export interface DbUserRow {
  id: string;
  name: string;
  email: string;
  password_hash: string;
  photo_data_url: string | null;
  language: string;
  preferences: Json;
  created_at: string | Date;
  updated_at: string | Date;
}

export interface DbUserProgressRow {
  user_id: string;
  challenge_streak: number;
  challenge_total_completed: number;
  last_challenge_completion: string | Date | null;
  monthly_summary: Json;
  created_at: string | Date;
  updated_at: string | Date;
}

export interface MonthlySummaryPayload {
  month: string;
  completions: number;
  focusKey: string;
  updatedAt: string;
  milestones: string[];
}

export interface UserProgressPayload {
  challengeStreak: number;
  challengeTotalCompleted: number;
  lastChallengeCompletion?: string;
  routineStreak: number;
  routineTotalCompleted: number;
  lastRoutineCompletion?: string;
  milestones: string[];
  routineMilestones: string[];
  monthlySummary?: MonthlySummaryPayload;
  routineMonthlySummary?: MonthlySummaryPayload;
}

let initPromise: Promise<void> | null = null;

const ensureSchema = async () => {
  await sql`
    CREATE TABLE IF NOT EXISTS app_users (
      id uuid PRIMARY KEY,
      name text NOT NULL,
      email text UNIQUE NOT NULL,
      password_hash text NOT NULL,
      photo_data_url text,
      language text NOT NULL DEFAULT 'pt',
      preferences jsonb NOT NULL DEFAULT '{}'::jsonb,
      created_at timestamptz NOT NULL DEFAULT now(),
      updated_at timestamptz NOT NULL DEFAULT now()
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS user_progress (
      user_id uuid PRIMARY KEY REFERENCES app_users(id) ON DELETE CASCADE,
      challenge_streak integer NOT NULL DEFAULT 0,
      challenge_total_completed integer NOT NULL DEFAULT 0,
      last_challenge_completion date,
      monthly_summary jsonb NOT NULL DEFAULT '{}'::jsonb,
      routine_streak integer NOT NULL DEFAULT 0,
      routine_total_completed integer NOT NULL DEFAULT 0,
      last_routine_completion date,
      routine_monthly_summary jsonb NOT NULL DEFAULT '{}'::jsonb,
      created_at timestamptz NOT NULL DEFAULT now(),
      updated_at timestamptz NOT NULL DEFAULT now()
    );
  `;

  await sql`ALTER TABLE user_progress ADD COLUMN IF NOT EXISTS routine_streak integer NOT NULL DEFAULT 0;`;
  await sql`ALTER TABLE user_progress ADD COLUMN IF NOT EXISTS routine_total_completed integer NOT NULL DEFAULT 0;`;
  await sql`ALTER TABLE user_progress ADD COLUMN IF NOT EXISTS last_routine_completion date;`;
  await sql`ALTER TABLE user_progress ADD COLUMN IF NOT EXISTS routine_monthly_summary jsonb NOT NULL DEFAULT '{}'::jsonb;`;

  await sql`
    CREATE TABLE IF NOT EXISTS user_progress_entries (
      id uuid PRIMARY KEY,
      user_id uuid NOT NULL REFERENCES app_users(id) ON DELETE CASCADE,
      activity text NOT NULL,
      completed_at date NOT NULL,
      metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
      created_at timestamptz NOT NULL DEFAULT now(),
      updated_at timestamptz NOT NULL DEFAULT now()
    );
  `;

  await sql`ALTER TABLE user_progress_entries ADD COLUMN IF NOT EXISTS updated_at timestamptz NOT NULL DEFAULT now();`;

  await sql`
    CREATE UNIQUE INDEX IF NOT EXISTS user_progress_entries_unique
      ON user_progress_entries (user_id, activity, completed_at);
  `;
};

export const ensureDatabase = () => {
  if (!initPromise) {
    initPromise = ensureSchema();
  }
  return initPromise;
};

const normalizeDate = (value: string | Date | null | undefined) => {
  if (!value) return undefined;
  if (value instanceof Date) {
    return value.toISOString().slice(0, 10);
  }
  return value.slice(0, 10);
};

const mapMonthlySummary = (value: Json): MonthlySummaryPayload | undefined => {
  if (!value || typeof value !== "object") return undefined;
  const month = typeof value["month"] === "string" ? value["month"] : undefined;
  if (!month) return undefined;
  const completionsRaw = value["completions"];
  const completions = Number.isFinite(completionsRaw) ? Number(completionsRaw) : 0;
  const focusKey = typeof value["focusKey"] === "string" ? (value["focusKey"] as string) : "startStrong";
  const updatedAt = typeof value["updatedAt"] === "string" ? (value["updatedAt"] as string) : new Date().toISOString();
  const milestones = Array.isArray(value["milestones"])
    ? (value["milestones"] as unknown[]).filter((item): item is string => typeof item === "string")
    : [];

  return {
    month,
    completions,
    focusKey,
    updatedAt,
    milestones,
  };
};

interface ProgressEntryInput {
  userId: string;
  activity: ProgressActivity;
  completedAt: string;
  metadata?: Record<string, unknown>;
}

const saveProgressEntry = async ({ userId, activity, completedAt, metadata }: ProgressEntryInput) => {
  await ensureDatabase();
  await sql`
    INSERT INTO user_progress_entries (id, user_id, activity, completed_at, metadata)
    VALUES (${randomUUID()}, ${userId}, ${activity}, ${completedAt}, ${JSON.stringify(metadata ?? {})}::jsonb)
    ON CONFLICT (user_id, activity, completed_at)
    DO UPDATE SET
      metadata = user_progress_entries.metadata || ${JSON.stringify(metadata ?? {})}::jsonb,
      updated_at = now();
  `;
};

const baseProgress: UserProgressPayload = {
  challengeStreak: 0,
  challengeTotalCompleted: 0,
  routineStreak: 0,
  routineTotalCompleted: 0,
  milestones: [],
  routineMilestones: [],
};

const toUserProgress = (row?: DbUserProgressRow | null): UserProgressPayload => {
  if (!row) {
    return baseProgress;
  }

  const monthlySummary = mapMonthlySummary(row.monthly_summary);
  const routineMonthlySummary = mapMonthlySummary(row.routine_monthly_summary);
  const lastChallengeCompletion = normalizeDate(row.last_challenge_completion);
  const lastRoutineCompletion = normalizeDate(row.last_routine_completion);

  const milestoneSet = new Set<string>();
  const routineMilestoneSet = new Set<string>();

  if ((row.challenge_streak ?? 0) >= 7) milestoneSet.add("streak7");
  if ((row.challenge_streak ?? 0) >= 14) milestoneSet.add("streak14");
  if ((row.challenge_streak ?? 0) >= 30) milestoneSet.add("streak30");
  if ((row.challenge_total_completed ?? 0) >= 30) milestoneSet.add("total30");
  if (monthlySummary) {
    for (const item of monthlySummary.milestones) {
      milestoneSet.add(item);
    }
  }

  if ((row.routine_streak ?? 0) >= 7) {
    routineMilestoneSet.add("routineStreak7");
    milestoneSet.add("routineStreak7");
  }
  if ((row.routine_streak ?? 0) >= 30) {
    routineMilestoneSet.add("routineStreak30");
    milestoneSet.add("routineStreak30");
  }
  if ((row.routine_total_completed ?? 0) >= 30) {
    routineMilestoneSet.add("routineTotal30");
    milestoneSet.add("routineTotal30");
  }
  if (routineMonthlySummary) {
    for (const item of routineMonthlySummary.milestones) {
      routineMilestoneSet.add(item);
      milestoneSet.add(item);
    }
  }

  return {
    challengeStreak: row.challenge_streak ?? 0,
    challengeTotalCompleted: row.challenge_total_completed ?? 0,
    lastChallengeCompletion,
    routineStreak: row.routine_streak ?? 0,
    routineTotalCompleted: row.routine_total_completed ?? 0,
    lastRoutineCompletion,
    milestones: Array.from(milestoneSet),
    routineMilestones: Array.from(routineMilestoneSet),
    monthlySummary,
    routineMonthlySummary,
  };
};

export const toPublicUser = (row: DbUserRow, progressRow?: DbUserProgressRow | null) => ({
  id: row.id,
  name: row.name,
  email: row.email,
  language: row.language,
  photoDataUrl: row.photo_data_url ?? undefined,
  preferences: (row.preferences ?? undefined) as Record<string, unknown> | undefined,
  createdAt: typeof row.created_at === "string" ? row.created_at : row.created_at.toISOString(),
  updatedAt: typeof row.updated_at === "string" ? row.updated_at : row.updated_at.toISOString(),
  progress: toUserProgress(progressRow),
});

export const findUserByEmail = async (email: string) => {
  await ensureDatabase();
  const result = await sql<DbUserRow>`SELECT * FROM app_users WHERE email = ${email} LIMIT 1;`;
  return result.rows[0] ?? null;
};

export const findUserById = async (id: string) => {
  await ensureDatabase();
  const result = await sql<DbUserRow>`SELECT * FROM app_users WHERE id = ${id} LIMIT 1;`;
  return result.rows[0] ?? null;
};

const ensureUserProgressRow = async (userId: string) => {
  await ensureDatabase();
  const existing = await sql<DbUserProgressRow>`SELECT * FROM user_progress WHERE user_id = ${userId} LIMIT 1;`;
  if (existing.rows[0]) {
    return existing.rows[0];
  }

  await sql`
    INSERT INTO user_progress (user_id)
    VALUES (${userId})
    ON CONFLICT (user_id) DO NOTHING;
  `;

  const created = await sql<DbUserProgressRow>`SELECT * FROM user_progress WHERE user_id = ${userId} LIMIT 1;`;
  return created.rows[0]!;
};

export const getUserProgressRow = async (userId: string) => {
  await ensureDatabase();
  const result = await sql<DbUserProgressRow>`SELECT * FROM user_progress WHERE user_id = ${userId} LIMIT 1;`;
  return result.rows[0] ?? null;
};

export const getUserProgress = async (userId: string): Promise<UserProgressPayload> => {
  const row = await ensureUserProgressRow(userId);
  return toUserProgress(row);
};

export const buildPublicUser = async (row: DbUserRow) => {
  const progressRow = await ensureUserProgressRow(row.id);
  return toPublicUser(row, progressRow);
};

export const getPublicUserById = async (id: string) => {
  const row = await findUserById(id);
  if (!row) return null;
  return buildPublicUser(row);
};

interface InsertUserInput {
  name: string;
  email: string;
  passwordHash: string;
  language: string;
  photoDataUrl?: string | null;
  preferences?: Record<string, unknown>;
}

export const insertUser = async (input: InsertUserInput) => {
  await ensureDatabase();
  const id = randomUUID();
  const prefs = input.preferences ?? {};
  const result = await sql<DbUserRow>`
    INSERT INTO app_users (id, name, email, password_hash, photo_data_url, language, preferences)
    VALUES (${id}, ${input.name}, ${input.email.toLowerCase()}, ${input.passwordHash}, ${input.photoDataUrl ?? null}, ${input.language}, ${JSON.stringify(prefs)}::jsonb)
    RETURNING *;
  `;
  const row = result.rows[0];
  if (!row) return null;
  await ensureUserProgressRow(row.id);
  return row;
};

interface UpdateUserInput {
  name?: string;
  language?: string;
  photoDataUrl?: string | null;
  preferences?: Record<string, unknown>;
}

export const updateUserById = async (id: string, patch: UpdateUserInput) => {
  await ensureDatabase();
  const updates: any[] = [];

  if (patch.name !== undefined) updates.push(sql`name = ${patch.name}`);
  if (patch.language !== undefined) updates.push(sql`language = ${patch.language}`);
  if (patch.photoDataUrl !== undefined) updates.push(sql`photo_data_url = ${patch.photoDataUrl}`);
  if (patch.preferences !== undefined) updates.push(sql`preferences = ${JSON.stringify(patch.preferences)}::jsonb`);

  updates.push(sql`updated_at = now()`);

  const result = await sql<DbUserRow>`
    UPDATE app_users
    SET ${sql.join(updates, sql`, `)}
    WHERE id = ${id}
    RETURNING *;
  `;
  const row = result.rows[0] ?? null;
  if (!row) return null;
  await ensureUserProgressRow(id);
  return row;
};

const diffInDays = (current: Date, previous: Date) => {
  const msPerDay = 1000 * 60 * 60 * 24;
  const currentUTC = Date.UTC(current.getUTCFullYear(), current.getUTCMonth(), current.getUTCDate());
  const previousUTC = Date.UTC(previous.getUTCFullYear(), previous.getUTCMonth(), previous.getUTCDate());
  return Math.round((currentUTC - previousUTC) / msPerDay);
};

const chooseFocusKey = (streak: number, completions: number) => {
  if (streak >= 21 || completions >= 16) return "sustainRhythm";
  if (streak >= 7 || completions >= 8) return "buildConsistency";
  if (completions >= 4) return "refineMeals";
  return "startStrong";
};

interface ChallengeUpdateOptions {
  userId: string;
  completedAt?: string | Date;
  day?: number;
}

interface RoutineUpdateOptions {
  userId: string;
  completedAt?: string | Date;
  habitsCompleted?: string[];
}

export const recordChallengeCompletion = async ({ userId, completedAt, day }: ChallengeUpdateOptions) => {
  await ensureDatabase();
  const progressRow = await ensureUserProgressRow(userId);

  const now = completedAt ? new Date(completedAt) : new Date();
  if (Number.isNaN(now.getTime())) {
    throw new Error("Invalid completion date");
  }

  const completionDate = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  const completionDateStr = completionDate.toISOString().slice(0, 10);

  const lastCompletionStr = normalizeDate(progressRow.last_challenge_completion);
  const lastCompletionDate = lastCompletionStr ? new Date(`${lastCompletionStr}T00:00:00Z`) : null;

  let streak = progressRow.challenge_streak ?? 0;
  let totalCompleted = progressRow.challenge_total_completed ?? 0;
  let shouldIncrement = true;

  if (lastCompletionDate) {
    const diff = diffInDays(completionDate, lastCompletionDate);
    if (diff === 0) {
      shouldIncrement = false;
    } else if (diff === 1) {
      streak += 1;
    } else {
      streak = 1;
    }
  } else {
    streak = 1;
  }

  if (shouldIncrement) {
    totalCompleted += 1;
    if (!lastCompletionDate) {
      streak = 1;
    }
  }

  const monthKey = completionDateStr.slice(0, 7);
  const monthlySummaryRaw = (progressRow.monthly_summary ?? {}) as Record<string, unknown>;
  const currentMonthKey = typeof monthlySummaryRaw["month"] === "string" ? (monthlySummaryRaw["month"] as string) : null;
  let monthlyCompletions = Number(monthlySummaryRaw["completions"] ?? 0);
  if (currentMonthKey !== monthKey) {
    monthlyCompletions = 0;
  }
  if (shouldIncrement) {
    monthlyCompletions += 1;
  }

  const monthlyMilestoneSet = new Set<string>(
    Array.isArray(monthlySummaryRaw["milestones"])
      ? (monthlySummaryRaw["milestones"] as unknown[]).filter((item): item is string => typeof item === "string")
      : []
  );

  if (streak >= 7) monthlyMilestoneSet.add("streak7");
  if (streak >= 14) monthlyMilestoneSet.add("streak14");
  if (streak >= 30) monthlyMilestoneSet.add("streak30");
  if (totalCompleted >= 30) monthlyMilestoneSet.add("total30");
  if (monthlyCompletions >= 12) monthlyMilestoneSet.add("month12");

  const monthlySummary = {
    month: monthKey,
    completions: monthlyCompletions,
    focusKey: chooseFocusKey(streak, monthlyCompletions),
    updatedAt: new Date().toISOString(),
    milestones: Array.from(monthlyMilestoneSet),
  };

  const effectiveCompletion = shouldIncrement || !lastCompletionStr ? completionDateStr : lastCompletionStr;

  const entryMetadata: Record<string, unknown> = {
    streak,
    totalCompleted,
    month: monthKey,
    monthCompletions: monthlyCompletions,
  };
  if (typeof day === "number" && Number.isFinite(day)) {
    entryMetadata.day = day;
  }
  entryMetadata.milestones = monthlySummary.milestones;

  await saveProgressEntry({
    userId,
    activity: "challenge",
    completedAt: completionDateStr,
    metadata: entryMetadata,
  });

  const updated = await sql<DbUserProgressRow>`
    UPDATE user_progress
    SET challenge_streak = ${streak},
        challenge_total_completed = ${totalCompleted},
        last_challenge_completion = ${effectiveCompletion},
        monthly_summary = ${JSON.stringify(monthlySummary)}::jsonb,
        updated_at = now()
    WHERE user_id = ${userId}
    RETURNING *;
  `;

  return toUserProgress(updated.rows[0]);
};
export const recordRoutineCompletion = async ({ userId, completedAt, habitsCompleted }: RoutineUpdateOptions) => {
  await ensureDatabase();
  const progressRow = await ensureUserProgressRow(userId);

  const now = completedAt ? new Date(completedAt) : new Date();
  if (Number.isNaN(now.getTime())) {
    throw new Error("Invalid completion date");
  }

  const completionDate = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  const completionDateStr = completionDate.toISOString().slice(0, 10);

  const lastCompletionStr = normalizeDate(progressRow.last_routine_completion);
  const lastCompletionDate = lastCompletionStr ? new Date(`${lastCompletionStr}T00:00:00Z`) : null;

  let streak = progressRow.routine_streak ?? 0;
  let totalCompleted = progressRow.routine_total_completed ?? 0;
  let shouldIncrement = true;

  if (lastCompletionDate) {
    const diff = diffInDays(completionDate, lastCompletionDate);
    if (diff === 0) {
      shouldIncrement = false;
    } else if (diff === 1) {
      streak += 1;
    } else {
      streak = 1;
    }
  } else {
    streak = 1;
  }

  if (shouldIncrement) {
    totalCompleted += 1;
    if (!lastCompletionDate) {
      streak = 1;
    }
  }

  const monthKey = completionDateStr.slice(0, 7);
  const monthlySummaryRaw = (progressRow.routine_monthly_summary ?? {}) as Record<string, unknown>;
  const currentMonthKey = typeof monthlySummaryRaw["month"] === "string" ? (monthlySummaryRaw["month"] as string) : null;
  let monthlyCompletions = Number(monthlySummaryRaw["completions"] ?? 0);
  if (currentMonthKey !== monthKey) {
    monthlyCompletions = 0;
  }
  if (shouldIncrement) {
    monthlyCompletions += 1;
  }

  const monthlyMilestoneSet = new Set<string>(
    Array.isArray(monthlySummaryRaw["milestones"])
      ? (monthlySummaryRaw["milestones"] as unknown[]).filter((item): item is string => typeof item === "string")
      : []
  );

  if (streak >= 7) monthlyMilestoneSet.add("routineStreak7");
  if (streak >= 14) monthlyMilestoneSet.add("routineStreak14");
  if (streak >= 30) monthlyMilestoneSet.add("routineStreak30");
  if (totalCompleted >= 30) monthlyMilestoneSet.add("routineTotal30");
  if (monthlyCompletions >= 16) monthlyMilestoneSet.add("routineMonth16");

  const monthlySummary = {
    month: monthKey,
    completions: monthlyCompletions,
    focusKey: chooseFocusKey(streak, monthlyCompletions),
    updatedAt: new Date().toISOString(),
    milestones: Array.from(monthlyMilestoneSet),
  };

  const effectiveCompletion = shouldIncrement || !lastCompletionStr ? completionDateStr : lastCompletionStr;

  const entryMetadata: Record<string, unknown> = {
    streak,
    totalCompleted,
    month: monthKey,
    monthCompletions: monthlyCompletions,
  };
  if (Array.isArray(habitsCompleted) && habitsCompleted.length > 0) {
    entryMetadata.habits = habitsCompleted;
  }
  entryMetadata.milestones = monthlySummary.milestones;

  await saveProgressEntry({
    userId,
    activity: "routine",
    completedAt: completionDateStr,
    metadata: entryMetadata,
  });

  const updated = await sql<DbUserProgressRow>`
    UPDATE user_progress
    SET routine_streak = ${streak},
        routine_total_completed = ${totalCompleted},
        last_routine_completion = ${effectiveCompletion},
        routine_monthly_summary = ${JSON.stringify(monthlySummary)}::jsonb,
        updated_at = now()
    WHERE user_id = ${userId}
    RETURNING *;
  `;

  return toUserProgress(updated.rows[0]);
};



