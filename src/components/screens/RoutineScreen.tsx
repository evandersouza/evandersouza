import React, { useMemo, useState } from "react";
import { WellnessCard } from "../ui/card-wellness";
import { Button } from "../ui/button";
import { Progress } from "../ui/progress";
import { Badge } from "../ui/badge";
import { Checkbox } from "../ui/checkbox";
import {
  Sun,
  Sunset,
  Moon,
  Droplet,
  Utensils,
  Activity,
  Wind,
  CheckCircle,
  Clock,
} from "lucide-react";
import { useTranslation } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";

type RoutinePeriod = "morning" | "afternoon" | "evening";

interface PeriodConfig {
  id: RoutinePeriod;
  subtitleKey: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface Habit {
  id: string;
  titleKey: string;
  descriptionKey: string;
  icon: React.ComponentType<{ className?: string }>;
  period: RoutinePeriod;
  timeRecommendation?: string;
}

const PERIODS: PeriodConfig[] = [
  { id: "morning", subtitleKey: "routine.period.morning.subtitle", icon: Sun },
  { id: "afternoon", subtitleKey: "routine.period.afternoon.subtitle", icon: Sunset },
  { id: "evening", subtitleKey: "routine.period.evening.subtitle", icon: Moon },
];

const HABITS: Habit[] = [
  {
    id: "water-morning",
    titleKey: "routine.habit.waterMorning.title",
    descriptionKey: "routine.habit.waterMorning.description",
    icon: Droplet,
    period: "morning",
    timeRecommendation: "7h00 - 8h00",
  },
  {
    id: "breathing",
    titleKey: "routine.habit.breathing.title",
    descriptionKey: "routine.habit.breathing.description",
    icon: Wind,
    period: "morning",
  },
  {
    id: "mindful-meal",
    titleKey: "routine.habit.mindfulMeal.title",
    descriptionKey: "routine.habit.mindfulMeal.description",
    icon: Utensils,
    period: "morning",
  },
  {
    id: "movement",
    titleKey: "routine.habit.movement.title",
    descriptionKey: "routine.habit.movement.description",
    icon: Activity,
    period: "afternoon",
    timeRecommendation: "14h00 - 16h00",
  },
  {
    id: "water-afternoon",
    titleKey: "routine.habit.waterAfternoon.title",
    descriptionKey: "routine.habit.waterAfternoon.description",
    icon: Droplet,
    period: "afternoon",
  },
  {
    id: "light-dinner",
    titleKey: "routine.habit.lightDinner.title",
    descriptionKey: "routine.habit.lightDinner.description",
    icon: Utensils,
    period: "evening",
  },
  {
    id: "reflection",
    titleKey: "routine.habit.reflection.title",
    descriptionKey: "routine.habit.reflection.description",
    icon: Moon,
    period: "evening",
  },
];

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, "") ?? "";
const ROUTINE_ENDPOINT = `${API_BASE_URL}/api/progress/routine`;
const MINIMUM_HABITS_REQUIRED = Math.max(3, Math.ceil(HABITS.length * 0.6));


const RoutineScreen: React.FC = () => {
  const { t, language } = useTranslation();
  const { user, refresh } = useAuth();
  const progress = user?.progress;
  const [completedHabits, setCompletedHabits] = useState<string[]>([]);
  const [isSyncing, setIsSyncing] = useState(false);

  const toggleHabit = (habitId: string) => {
    setCompletedHabits((prev) =>
      prev.includes(habitId)
        ? prev.filter((id) => id !== habitId)
        : [...prev, habitId]
    );
  };


  const hasCompletedToday = useMemo(() => {
    if (!progress?.lastRoutineCompletion) return false;
    const today = new Date().toISOString().slice(0, 10);
    return today === progress.lastRoutineCompletion;
  }, [progress?.lastRoutineCompletion]);

  const minimumHabitsRequired = MINIMUM_HABITS_REQUIRED;
  const remainingHabits = Math.max(0, minimumHabitsRequired - completedHabits.length);
  const canCompleteRoutine = completedHabits.length >= minimumHabitsRequired;
  const routineCompletionDisabled = !canCompleteRoutine || isSyncing || hasCompletedToday || !user?.id;

  const formattedLastRoutine = useMemo(() => {
    if (!progress?.lastRoutineCompletion) return null;
    const date = new Date(`${progress.lastRoutineCompletion}T00:00:00Z`);
    if (Number.isNaN(date.getTime())) {
      return progress.lastRoutineCompletion;
    }
    return new Intl.DateTimeFormat(language, {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(date);
  }, [progress?.lastRoutineCompletion, language]);

  const routineMilestoneItems = useMemo(
    () =>
      (progress?.routineMilestones ?? []).map((key) => ({
        key,
        label: t(`progress.overview.milestone.${key}`),
      })),
    [progress?.routineMilestones, t]
  );

  const routineMonthlySummary = progress?.routineMonthlySummary;

  const routineMonthLabel = useMemo(() => {
    if (!routineMonthlySummary?.month) return null;
    const parts = routineMonthlySummary.month.split("-").map((value) => Number(value));
    if (parts.length < 2 || Number.isNaN(parts[0]) || Number.isNaN(parts[1])) {
      return routineMonthlySummary.month;
    }
    const date = new Date(Date.UTC(parts[0], parts[1] - 1, 1));
    return new Intl.DateTimeFormat(language, { month: "long", year: "numeric" }).format(date);
  }, [routineMonthlySummary?.month, language]);

  const routineMonthlyUpdatedLabel = useMemo(() => {
    if (!routineMonthlySummary?.updatedAt) return null;
    const date = new Date(routineMonthlySummary.updatedAt);
    if (Number.isNaN(date.getTime())) return null;
    return new Intl.DateTimeFormat(language, { day: "2-digit", month: "short" }).format(date);
  }, [routineMonthlySummary?.updatedAt, language]);

  const routineFocusMessage = routineMonthlySummary
    ? t(`progress.monthly.focus.${routineMonthlySummary.focusKey ?? "startStrong"}`)
    : t("progress.monthly.focus.startStrong");

  const routineMonthlyMilestoneLabels = useMemo(
    () =>
      (routineMonthlySummary?.milestones ?? []).map((key) => ({
        key,
        label: t(`progress.overview.milestone.${key}`),
      })),
    [routineMonthlySummary?.milestones, t]
  );

  const handleRoutineCompletion = async () => {
    if (!user?.id || routineCompletionDisabled) {
      return;
    }
    setIsSyncing(true);
    try {
      await fetch(ROUTINE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: user.id,
          completedAt: new Date().toISOString(),
          habitsCompleted: completedHabits,
        }),
      });
      await refresh();
      setCompletedHabits([]);
    } catch (error) {
      console.error("routine: failed to record completion", error);
    } finally {
      setIsSyncing(false);
    }
  };

  const completionPercentage = Math.round((completedHabits.length / HABITS.length) * 100);

  const periodData = useMemo(
    () =>
      PERIODS.map((period) => ({
        id: period.id,
        title: t(`home.routine.period.${period.id}`),
        subtitle: t(period.subtitleKey),
        icon: period.icon,
      })),
    [t]
  );

  return (
    <div className="min-h-screen bg-gradient-soft pb-20">
      <div className="p-6 space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-bold text-foreground">{t("routine.title")}</h1>
          <p className="text-muted-foreground">{t("routine.subtitle")}</p>
        </div>

        <WellnessCard
          title={t("routine.progress.title")}
          description={t("routine.progress.description", { done: completedHabits.length, total: HABITS.length })}
          variant="glow"
          icon={<CheckCircle className="w-5 h-5" />}
        >
          <div className="space-y-4">
            {progress && (
              <>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl bg-primary/10 p-4">
                    <p className="text-xs font-semibold uppercase text-primary/70">
                      {t("routine.progress.metric.streak")}
                    </p>
                    <p className="text-2xl font-bold text-primary">{progress.routineStreak}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {t("routine.progress.streakLabel", { count: progress.routineStreak })}
                    </p>
                  </div>
                  <div className="rounded-xl bg-muted/30 p-4">
                    <p className="text-xs font-semibold uppercase text-muted-foreground">
                      {t("routine.progress.metric.total")}
                    </p>
                    <p className="text-2xl font-bold text-foreground">{progress.routineTotalCompleted}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {t("routine.progress.totalLabel", { count: progress.routineTotalCompleted })}
                    </p>
                  </div>
                </div>

                <div className="rounded-lg border border-dashed border-muted p-4">
                  <p className="text-xs font-semibold uppercase text-muted-foreground tracking-wide">
                    {t("routine.progress.lastCompletionLabel")}
                  </p>
                  <p className="text-sm text-foreground">
                    {formattedLastRoutine
                      ? t("routine.progress.lastCompletion", { date: formattedLastRoutine })
                      : t("routine.progress.lastCompletion.placeholder")}
                  </p>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase text-muted-foreground tracking-wide">
                    {t("routine.progress.milestonesTitle")}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {routineMilestoneItems.length > 0 ? (
                      routineMilestoneItems.map((item) => (
                        <Badge key={item.key} variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                          {item.label}
                        </Badge>
                      ))
                    ) : (
                      <span className="text-xs text-muted-foreground">{t("routine.progress.milestonesEmpty")}</span>
                    )}
                  </div>
                </div>
              </>
            )}

            <Progress value={completionPercentage} className="w-full" />
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">
                {t("routine.progress.completed", { percent: completionPercentage })}
              </span>
              <span className="text-primary font-medium">{t("routine.progress.encouragement")}</span>
            </div>

            <div className="space-y-2">
              <Button className="w-full" onClick={handleRoutineCompletion} disabled={routineCompletionDisabled}>
                <CheckCircle className="w-4 h-4 mr-2" />
                {hasCompletedToday
                  ? t("routine.progress.completedToday")
                  : t("routine.progress.markComplete")}
              </Button>
              {!canCompleteRoutine && !hasCompletedToday && (
                <p className="text-xs text-muted-foreground text-center">
                  {t("routine.progress.needHabits", { remaining: remainingHabits })}
                </p>
              )}
              {hasCompletedToday && (
                <Badge variant="secondary" className="flex items-center justify-center gap-2 px-3 py-1 text-xs font-medium bg-success/10 text-success border-success/20">
                  <CheckCircle className="w-3 h-3" />
                  {t("routine.progress.todayComplete")}
                </Badge>
              )}
            </div>

            {routineMonthlySummary && (
              <div className="rounded-lg bg-muted/30 p-4 space-y-2">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm font-semibold text-foreground">
                    {t("routine.progress.monthlySubtitle", {
                      month: routineMonthLabel ?? routineMonthlySummary.month,
                      count: routineMonthlySummary.completions,
                    })}
                  </p>
                  {routineMonthlyUpdatedLabel && (
                    <span className="text-xs text-muted-foreground">
                      {t("routine.progress.monthlyUpdatedAt", { date: routineMonthlyUpdatedLabel })}
                    </span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">{routineFocusMessage}</p>
                {routineMonthlyMilestoneLabels.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {routineMonthlyMilestoneLabels.map((item) => (
                      <Badge key={`routine-monthly-${item.key}`} variant="outline">
                        {item.label}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </WellnessCard>

        {periodData.map((period) => {
          const periodHabits = HABITS.filter((habit) => habit.period === period.id);
          const completedInPeriod = periodHabits.filter((habit) => completedHabits.includes(habit.id));

          return (
            <WellnessCard
              key={period.id}
              title={period.title}
              description={period.subtitle}
              icon={<period.icon className="w-5 h-5 text-primary" />}
              variant={completedInPeriod.length === periodHabits.length ? "success" : "default"}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">
                    {t("routine.period.summary", { done: completedInPeriod.length, total: periodHabits.length })}
                  </span>
                  {completedInPeriod.length === periodHabits.length && (
                    <CheckCircle className="w-4 h-4 text-success" />
                  )}
                </div>

                <div className="space-y-3">
                  {periodHabits.map((habit) => {
                    const HabitIcon = habit.icon;
                    const isCompleted = completedHabits.includes(habit.id);

                    return (
                      <div
                        key={habit.id}
                        className={`flex items-start gap-3 rounded-lg border transition-wellness p-3 ${
                          isCompleted ? "bg-success text-white border-success/20" : "bg-card border-border hover:bg-muted/30"
                        }`}
                      >
                        <Checkbox
                          checked={isCompleted}
                          onCheckedChange={() => toggleHabit(habit.id)}
                          className="mt-1"
                        />
                        <div className="flex-1 space-y-1">
                          <div className="flex items-center gap-2">
                            <HabitIcon className="w-4 h-4 text-primary" />
                            <h4
                              className={`text-sm font-medium ${
                                isCompleted ? "line-through text-muted-foreground" : "text-foreground"
                              }`}
                            >
                              {t(habit.titleKey)}
                            </h4>
                          </div>
                          <p className="text-sm text-muted-foreground">{t(habit.descriptionKey)}</p>
                          {habit.timeRecommendation && (
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Clock className="w-3 h-3" />
                              <span>{habit.timeRecommendation}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </WellnessCard>
          );
        })}

        <WellnessCard
          title={t("routine.remember.title")}
          description={t("routine.remember.subtitle")}
          variant="glow"
        >
          <div className="text-center space-y-3">
            <div className="text-4xl">:)</div>
            <p className="text-sm text-muted-foreground">{t("routine.remember.message")}</p>
            {completionPercentage >= 80 && (
              <Button className="w-full">
                <CheckCircle className="w-4 h-4 mr-2" />
                {t("routine.remember.cta")}
              </Button>
            )}
          </div>
        </WellnessCard>
      </div>
    </div>
  );
};

export default RoutineScreen;

