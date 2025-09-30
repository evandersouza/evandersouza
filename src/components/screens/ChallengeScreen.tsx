import React, { useMemo, useState } from "react";
import { WellnessCard } from "../ui/card-wellness";
import { Button } from "../ui/button";
import { Progress } from "../ui/progress";
import { Badge } from "../ui/badge";
import { Calendar, CheckCircle, Target, Lightbulb, Heart, Trophy, Flame } from "lucide-react";
import { useTranslation } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";

type ChallengeDayConfig = {
  day: number;
  titleKey: string;
  habitKey: string;
  tipKey: string;
  reflectionKey: string;
};

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, "") ?? "";
const PROGRESS_ENDPOINT = `${API_BASE_URL}/api/progress/challenge`;

const challengeDays: ChallengeDayConfig[] = [
  {
    day: 1,
    titleKey: "challenge.days.1.title",
    habitKey: "challenge.days.1.habit",
    tipKey: "challenge.days.1.tip",
    reflectionKey: "challenge.days.1.reflection",
  },
  {
    day: 2,
    titleKey: "challenge.days.2.title",
    habitKey: "challenge.days.2.habit",
    tipKey: "challenge.days.2.tip",
    reflectionKey: "challenge.days.2.reflection",
  },
  {
    day: 3,
    titleKey: "challenge.days.3.title",
    habitKey: "challenge.days.3.habit",
    tipKey: "challenge.days.3.tip",
    reflectionKey: "challenge.days.3.reflection",
  },
  {
    day: 4,
    titleKey: "challenge.days.4.title",
    habitKey: "challenge.days.4.habit",
    tipKey: "challenge.days.4.tip",
    reflectionKey: "challenge.days.4.reflection",
  },
  {
    day: 5,
    titleKey: "challenge.days.5.title",
    habitKey: "challenge.days.5.habit",
    tipKey: "challenge.days.5.tip",
    reflectionKey: "challenge.days.5.reflection",
  },
  {
    day: 6,
    titleKey: "challenge.days.6.title",
    habitKey: "challenge.days.6.habit",
    tipKey: "challenge.days.6.tip",
    reflectionKey: "challenge.days.6.reflection",
  },
  {
    day: 7,
    titleKey: "challenge.days.7.title",
    habitKey: "challenge.days.7.habit",
    tipKey: "challenge.days.7.tip",
    reflectionKey: "challenge.days.7.reflection",
  },
];

const ChallengeScreen: React.FC = () => {
  const { t, language } = useTranslation();
  const { user, refresh } = useAuth();
  const progress = user?.progress;
  const completedDayList = useMemo(() => {
    const count = Math.min(progress?.challengeTotalCompleted ?? 0, challengeDays.length);
    return challengeDays.slice(0, count).map((day) => day.day);
  }, [progress?.challengeTotalCompleted]);

  const completedCount = completedDayList.length;

  const completedDaySet = useMemo(() => new Set(completedDayList), [completedDayList]);
  const hasCompletedToday = useMemo(() => {
    if (!progress?.lastChallengeCompletion) return false;
    const today = new Date().toISOString().slice(0, 10);
    return today === progress.lastChallengeCompletion;
  }, [progress?.lastChallengeCompletion]);
  const [isSyncing, setIsSyncing] = useState(false);

  const completionPercentage = Math.round((completedCount / challengeDays.length) * 100);

  const localizedDays = useMemo(
    () =>
      challengeDays.map((day) => ({
        ...day,
        title: t(day.titleKey),
        habit: t(day.habitKey),
        tip: t(day.tipKey),
        reflection: t(day.reflectionKey),
      })),
    [t]
  );

  const nextDay = useMemo(
    () => localizedDays.find((day) => !completedDaySet.has(day.day)),
    [completedDaySet, localizedDays]
  );

  const milestoneItems = useMemo(
    () =>
      (progress?.milestones ?? []).map((key) => ({
        key,
        label: t(`progress.overview.milestone.${key}`),
      })),
    [progress?.milestones, t]
  );

  const formattedLastCompletion = useMemo(() => {
    if (!progress?.lastChallengeCompletion) return null;
    const date = new Date(`${progress.lastChallengeCompletion}T00:00:00Z`);
    if (Number.isNaN(date.getTime())) {
      return progress.lastChallengeCompletion;
    }
    return new Intl.DateTimeFormat(language, {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(date);
  }, [progress?.lastChallengeCompletion, language]);

  const monthlySummary = progress?.monthlySummary;

  const monthLabel = useMemo(() => {
    if (!monthlySummary?.month) return null;
    const parts = monthlySummary.month.split("-").map((value) => Number(value));
    if (parts.length < 2 || Number.isNaN(parts[0]) || Number.isNaN(parts[1])) {
      return monthlySummary.month;
    }
    const date = new Date(Date.UTC(parts[0], parts[1] - 1, 1));
    return new Intl.DateTimeFormat(language, { month: "long", year: "numeric" }).format(date);
  }, [monthlySummary?.month, language]);

  const monthlyUpdatedLabel = useMemo(() => {
    if (!monthlySummary?.updatedAt) return null;
    const date = new Date(monthlySummary.updatedAt);
    if (Number.isNaN(date.getTime())) return null;
    return new Intl.DateTimeFormat(language, { day: "2-digit", month: "short" }).format(date);
  }, [monthlySummary?.updatedAt, language]);

  const monthlyFocusMessage = monthlySummary
    ? t(`progress.monthly.focus.${monthlySummary.focusKey ?? "startStrong"}`)
    : t("progress.monthly.focus.startStrong");

  const monthlyMilestoneLabels = useMemo(
    () =>
      (monthlySummary?.milestones ?? []).map((key) => ({
        key,
        label: t(`progress.overview.milestone.${key}`),
      })),
    [monthlySummary?.milestones, t]
  );

  const handleToggleDay = async (day: number) => {
    if (!user?.id || isSyncing) {
      return;
    }

    if (nextDay && day !== nextDay.day) {
      return;
    }

    if (hasCompletedToday) {
      return;
    }

    setIsSyncing(true);
    try {
      await fetch(PROGRESS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ userId: user.id, completedAt: new Date().toISOString(), day }),
      });
      await refresh();
    } catch (error) {
      console.error("challenge: failed to update progress", error);
    } finally {
      setIsSyncing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-soft pb-20">
      <div className="p-6 space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-bold text-foreground">{t("challenge.title")}</h1>
          <p className="text-muted-foreground">{t("challenge.subtitle")}</p>
        </div>

        {progress && (
          <WellnessCard
            title={t("progress.overview.title")}
            description={t("progress.overview.subtitle")}
            variant="default"
            icon={<Flame className="w-5 h-5 text-primary" />}
          >
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-primary/10 p-4">
                  <p className="text-xs font-semibold uppercase text-primary/70">
                    {t("progress.overview.metric.streak")}
                  </p>
                  <p className="text-2xl font-bold text-primary">{progress.challengeStreak}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {t("progress.overview.streakLabel", { count: progress.challengeStreak })}
                  </p>
                </div>
                <div className="rounded-xl bg-muted/30 p-4">
                  <p className="text-xs font-semibold uppercase text-muted-foreground">
                    {t("progress.overview.metric.total")}
                  </p>
                  <p className="text-2xl font-bold text-foreground">{progress.challengeTotalCompleted}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {t("progress.overview.totalLabel", { count: progress.challengeTotalCompleted })}
                  </p>
                </div>
              </div>

              {hasCompletedToday && (
                <Badge className="flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium bg-primary/10 text-primary border-primary/20" variant="secondary">
                  <CheckCircle className="w-3 h-3" />
                  {t("challenge.progress.todayComplete")}
                </Badge>
              )}

              <div className="rounded-lg border border-dashed border-muted p-4">
                <p className="text-xs font-semibold uppercase text-muted-foreground tracking-wide">
                  {t("progress.overview.lastCompletionLabel")}
                </p>
                <p className="text-sm text-foreground">
                  {formattedLastCompletion
                    ? t("progress.overview.lastCompletion", { date: formattedLastCompletion })
                    : t("progress.overview.lastCompletion.placeholder")}
                </p>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase text-muted-foreground tracking-wide">
                  {t("progress.overview.milestones.title")}
                </p>
                <div className="flex flex-wrap gap-2">
                  {milestoneItems.length > 0 ? (
                    milestoneItems.map((item) => (
                      <Badge key={item.key} variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                        {item.label}
                      </Badge>
                    ))
                  ) : (
                    <span className="text-xs text-muted-foreground">
                      {t("progress.overview.milestones.empty")}
                    </span>
                  )}
                </div>
              </div>

              {monthlySummary && (
                <div className="rounded-lg bg-muted/30 p-4 space-y-2">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm font-semibold text-foreground">
                      {t("progress.monthly.subtitle", {
                        month: monthLabel ?? monthlySummary.month,
                        count: monthlySummary.completions,
                      })}
                    </p>
                    {monthlyUpdatedLabel && (
                      <span className="text-xs text-muted-foreground">
                        {t("progress.monthly.updatedAt", { date: monthlyUpdatedLabel })}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{monthlyFocusMessage}</p>
                  {monthlyMilestoneLabels.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {monthlyMilestoneLabels.map((item) => (
                        <Badge key={`monthly-${item.key}`} variant="outline">
                          {item.label}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </WellnessCard>
        )}

        <WellnessCard
          title={t("challenge.progress.title")}
          description={t("challenge.progress.description", {
            done: completedCount,
            total: localizedDays.length,
          })}
          variant="glow"
          icon={<Trophy className="w-5 h-5" />}
        >
          <div className="space-y-4">
            <Progress value={completionPercentage} className="w-full h-3" />
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">
                {t("challenge.progress.completed", { percent: completionPercentage })}
              </span>
              <span className="text-primary font-medium">
                {completedCount === localizedDays.length
                  ? t("challenge.progress.completedAll")
                  : t("challenge.progress.remaining", {
                      remaining: localizedDays.length - completedCount,
                    })}
              </span>
            </div>
          </div>
        </WellnessCard>

        {nextDay && (
          <WellnessCard
            title={t("challenge.today.title", { day: nextDay.day })}
            description={nextDay.title}
            variant="success"
            icon={<Calendar className="w-5 h-5" />}
          >
            <div className="space-y-3">
              <div className="p-3 rounded-lg bg-success text-white">
                <h4 className="font-medium text-sm mb-1">{t("challenge.today.habitLabel")}</h4>
                <p className="text-sm">{nextDay.habit}</p>
              </div>
              <Button className="w-full" onClick={() => handleToggleDay(nextDay.day)} disabled={isSyncing || hasCompletedToday}>
                <CheckCircle className="w-4 h-4 mr-2" />
                {t("challenge.today.markCompleted", { day: nextDay.day })}
              </Button>
              {hasCompletedToday && (
                <p className="text-xs text-muted-foreground text-center">
                  {t("challenge.today.completedMessage")}
                </p>
              )}
            </div>
          </WellnessCard>
        )}

        <div className="space-y-4">
          {localizedDays.map((day) => {
            const isCompleted = completedDaySet.has(day.day);
            const isNext = nextDay?.day === day.day;

            return (
              <WellnessCard
                key={day.day}
                title={t("challenge.dayCard.title", { day: day.day, title: day.title })}
                description={day.habit}
                variant={isCompleted ? "success" : isNext ? "glow" : "default"}
                className={isCompleted ? "opacity-80" : undefined}
              >
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Target className="w-4 h-4 text-primary mt-1" />
                    <div>
                      <h4 className="font-semibold text-sm">{t("challenge.dayCard.habitHeading")}</h4>
                      <p className="text-sm text-muted-foreground">{day.habit}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Lightbulb className="w-4 h-4 text-warning mt-1" />
                    <div>
                      <h4 className="font-semibold text-sm">{t("challenge.dayCard.tipHeading")}</h4>
                      <p className="text-sm text-muted-foreground">{day.tip}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Heart className="w-4 h-4 text-rose-500 mt-1" />
                    <div>
                      <h4 className="font-semibold text-sm">{t("challenge.dayCard.reflectionHeading")}</h4>
                      <p className="text-sm text-muted-foreground">{day.reflection}</p>
                    </div>
                  </div>

                  <div>
                    {isCompleted ? (
                      <Badge variant="outline" className="flex items-center justify-center gap-2 py-2 text-xs font-medium">
                        <CheckCircle className="w-3 h-3 text-success" />
                        {t("challenge.dayCard.completedBadge")}
                      </Badge>
                    ) : (
                      <div className="space-y-2">
                        <Button
                          variant={isNext ? "default" : "outline"}
                          size="sm"
                          className="w-full"
                          onClick={() => handleToggleDay(day.day)}
                          disabled={!isNext || isSyncing || hasCompletedToday}
                        >
                          <CheckCircle className="w-4 h-4 mr-2" />
                          {t("challenge.dayCard.complete", { day: day.day })}
                        </Button>
                        {!isNext && (
                          <p className="text-xs text-muted-foreground text-center">
                            {t("challenge.dayCard.waitPrevious")}
                          </p>
                        )}
                        {isNext && hasCompletedToday && (
                          <p className="text-xs text-muted-foreground text-center">
                            {t("challenge.dayCard.afterMidnight")}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </WellnessCard>
            );
          })}
        </div>

        <WellnessCard
          title={t("challenge.finalMessage.title")}
          description={t("challenge.finalMessage.subtitle")}
          icon={<Heart className="w-5 h-5" />}
        >
          <div className="text-center space-y-3">
            <p className="text-sm text-muted-foreground">{t("challenge.finalMessage.body")}</p>
            {completedCount > 0 && (
              <Badge variant="secondary">
                {t("challenge.finalMessage.progress", { count: completedCount })}
              </Badge>
            )}
          </div>
        </WellnessCard>
      </div>
    </div>
  );
};

export default ChallengeScreen;
