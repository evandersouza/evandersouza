import { LanguageCode } from "@/types/i18n";

export interface UserPreferences {
  [key: string]: unknown;
}

export interface MonthlyProgressSummary {
  month: string;
  completions: number;
  focusKey: string;
  updatedAt: string;
  milestones: string[];
}

export interface UserProgress {
  challengeStreak: number;
  challengeTotalCompleted: number;
  lastChallengeCompletion?: string;
  routineStreak: number;
  routineTotalCompleted: number;
  lastRoutineCompletion?: string;
  milestones: string[];
  routineMilestones: string[];
  monthlySummary?: MonthlyProgressSummary;
  routineMonthlySummary?: MonthlyProgressSummary;
}

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  language: LanguageCode;
  photoDataUrl?: string;
  preferences?: UserPreferences;
  progress: UserProgress;
}

export interface UserRegistrationPayload {
  name: string;
  email: string;
  password: string;
  language: LanguageCode;
  photoDataUrl?: string;
  preferences?: UserPreferences;
}

export type UserProfilePatch = Partial<Omit<UserAccount, "id" | "email" | "progress">> & {
  preferences?: UserPreferences;
};
