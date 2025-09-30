import React, { useMemo } from "react";
import {
  Sparkles,
  ClipboardList,
  Timer,
  Utensils,
  Heart,
  AlertTriangle,
  CheckCircle,
  Flame,
  Droplet,
  Leaf,
  Moon,
  Sun,
  Sunset,
  User as UserIcon,
  Flower2,
} from "lucide-react";

import { WellnessCard } from "../ui/card-wellness";
import { Button } from "../ui/button";
import { Progress } from "../ui/progress";
import { Badge } from "../ui/badge";
import heroDesktop from "@/assets/hero-ventre-desktop.png.png";
import heroMobile from "@/assets/hero-ventre-mobile.png.png";
import { QuestionnaireResults } from "@/types/questionnaire";
import { useTranslation } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";

type RoutinePeriod = "morning" | "afternoon" | "evening";

interface AnalysisConfigItem {
  icon: React.ComponentType<{ className?: string }>;
  titleKey: string;
  subtitleKey: string;
  titleParams?: Record<string, string | number>;
  subtitleParams?: Record<string, string | number>;
}

const analysisConfig: AnalysisConfigItem[] = [
  {
    icon: Sparkles,
    titleKey: "home.analysisHighlights.questions.title",
    subtitleKey: "home.analysisHighlights.questions.subtitle",
    titleParams: { count: 6 },
  },
  {
    icon: ClipboardList,
    titleKey: "home.analysisHighlights.plan.title",
    subtitleKey: "home.analysisHighlights.plan.subtitle",
  },
  {
    icon: Timer,
    titleKey: "home.analysisHighlights.routine.title",
    subtitleKey: "home.analysisHighlights.routine.subtitle",
  },
];

interface QuickTipConfigItem {
  icon: React.ComponentType<{ className?: string }>;
  textKey: string;
}

const quickTipConfig: QuickTipConfigItem[] = [
  { textKey: "home.tips.chewSlow", icon: CheckCircle },
  { textKey: "home.tips.drinkWater", icon: Droplet },
  { textKey: "home.tips.addFiber", icon: Leaf },
  { textKey: "home.tips.breathe", icon: Sparkles },
];

const routineConfig: Record<
  RoutinePeriod,
  {
    icon: React.ComponentType<{ className?: string }>;
    labelKey: string;
    total: number;
    match: (id: string) => boolean;
  }
> = {
  morning: {
    icon: Sun,
    labelKey: "home.routine.period.morning",
    total: 3,
    match: (id) => id.includes("-morning") || ["breathing", "mindful-meal"].includes(id),
  },
  afternoon: {
    icon: Sunset,
    labelKey: "home.routine.period.afternoon",
    total: 2,
    match: (id) => id.includes("-afternoon") || ["movement"].includes(id),
  },
  evening: {
    icon: Moon,
    labelKey: "home.routine.period.evening",
    total: 2,
    match: (id) => id.includes("-evening") || ["light-dinner", "reflection"].includes(id),
  },
};

const routineOrder: RoutinePeriod[] = ["morning", "afternoon", "evening"];

interface HomeScreenProps {
  questionnaireResults: QuestionnaireResults | null;
  onStartQuestionnaire: () => void;
  onViewResults: () => void;
  onGoToDiet: () => void;
  onGoToRoutine?: () => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({
  questionnaireResults,
  onStartQuestionnaire,
  onViewResults,
  onGoToDiet,
  onGoToRoutine,
}) => {
  const { t, language } = useTranslation();
  const { user } = useAuth();
  const progress = user?.progress;

  const progressMilestoneBadges = useMemo(
    () =>
      (progress?.milestones ?? []).map((key) => ({
        key,
        label: t(`progress.overview.milestone.${key}`),
      })),
    [progress?.milestones, t]
  );

  const monthlySummary = progress?.monthlySummary;
  const monthlyGoal = 20;
  const monthlyPercent = monthlySummary
    ? Math.min(100, Math.round((monthlySummary.completions / monthlyGoal) * 100))
    : 0;
  const monthlyRemaining = monthlySummary
    ? Math.max(0, monthlyGoal - monthlySummary.completions)
    : monthlyGoal;

  const formattedMonthlyLabel = useMemo(() => {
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

  const monthlyMilestoneBadges = useMemo(
    () =>
      (monthlySummary?.milestones ?? []).map((key) => ({
        key,
        label: t(`progress.overview.milestone.${key}`),
      })),
    [monthlySummary?.milestones, t]
  );

  const monthlyFocusMessage = monthlySummary
    ? t(`progress.monthly.focus.${monthlySummary.focusKey ?? "startStrong"}`)
    : t("progress.monthly.focus.startStrong");

  const formattedLastChallenge = useMemo(() => {
    if (!progress?.lastChallengeCompletion) return null;
    const date = new Date(`${progress.lastChallengeCompletion}T00:00:00Z`);
    if (Number.isNaN(date.getTime())) {
      return progress.lastChallengeCompletion;
    }
    return new Intl.DateTimeFormat(language, { day: "2-digit", month: "short" }).format(date);
  }, [progress?.lastChallengeCompletion, language]);

  const formattedLastRoutine = useMemo(() => {
    if (!progress?.lastRoutineCompletion) return null;
    const date = new Date(`${progress.lastRoutineCompletion}T00:00:00Z`);
    if (Number.isNaN(date.getTime())) {
      return progress.lastRoutineCompletion;
    }
    return new Intl.DateTimeFormat(language, { day: "2-digit", month: "short" }).format(date);
  }, [progress?.lastRoutineCompletion, language]);
  const profileIcon = React.useMemo(() => {
    switch (questionnaireResults?.profile) {
      case "sensitive":
        return Flower2;
      case "moderate":
        return Heart;
      case "balanced":
        return Leaf;
      default:
        return UserIcon;
    }
  }, [questionnaireResults?.profile]);

  const weightKg = questionnaireResults?.weightKg;
  const heightCm = questionnaireResults?.heightCm;
  const bmi = questionnaireResults?.bmi;

  const formattedWeight = typeof weightKg === "number" && Number.isFinite(weightKg)
    ? `${weightKg.toFixed(1)} kg`
    : null;
  const formattedHeight = typeof heightCm === "number" && Number.isFinite(heightCm)
    ? `${(heightCm / 100).toFixed(2)} m`
    : null;
  const formattedBmi = typeof bmi === "number" && Number.isFinite(bmi)
    ? bmi.toFixed(1)
    : null;

  const analysisHighlights = React.useMemo(
    () =>
      analysisConfig.map((item) => ({
        icon: item.icon,
        title: t(item.titleKey, item.titleParams),
        subtitle: t(item.subtitleKey, item.subtitleParams),
      })),
    [t]
  );

  const quickTips = React.useMemo(
    () =>
      quickTipConfig.map((item) => ({
        icon: item.icon,
        text: t(item.textKey),
      })),
    [t]
  );

  const [routineProgress, setRoutineProgress] = React.useState(
    routineOrder.map((period) => ({ period, value: 0 }))
  );

  React.useEffect(() => {
    const emptyState = routineOrder.map((period) => ({ period, value: 0 }));
    try {
      const raw = localStorage.getItem("routine.completedHabits");
      if (!raw) {
        setRoutineProgress(emptyState);
        return;
      }
      const completed: string[] = JSON.parse(raw) || [];
      const doneCounts = routineOrder.reduce((acc, period) => {
        acc[period] = completed.filter((id) => routineConfig[period].match(id)).length;
        return acc;
      }, {} as Record<RoutinePeriod, number>);
      const clamp = (done: number, total: number) => Math.max(0, Math.min(100, Math.round((done / total) * 100)));
      setRoutineProgress(
        routineOrder.map((period) => ({
          period,
          value: clamp(doneCounts[period], routineConfig[period].total),
        }))
      );
    } catch {
      setRoutineProgress(emptyState);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-soft pb-20">
      <div className="relative overflow-hidden">
        <div
          className="block sm:hidden h-64 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroMobile})` }}
          aria-label={t("home.hero.alt")}
        />
        <div
          className="hidden sm:block h-72 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroDesktop})` }}
          aria-label={t("home.hero.alt")}
        />
      </div>

      <div className="p-6 space-y-6 -mt-8 relative z-10">
        {!questionnaireResults ? (
          <WellnessCard
            title={t("home.analysisCard.title")}
            description={t("home.analysisCard.description")}
            titleClassName="text-white"
            descriptionClassName="text-white"
            variant="glow"
            icon={<Sparkles className="w-5 h-5" />}
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 text-left">
              {analysisHighlights.map(({ icon: Icon, title, subtitle }) => (
                <div
                  key={title}
                  className="flex items-start gap-3 rounded-xl border border-primary/20 bg-white p-3 shadow-soft"
                >
                  <div className="rounded-full bg-primary/10 p-2 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{title}</p>
                    <p className="text-xs text-muted-foreground">{subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
            <Button className="w-full mt-4" onClick={onStartQuestionnaire}>
              <ClipboardList className="w-4 h-4 mr-2" />
              {t("home.analysisCard.cta", { minutes: 2 })}
            </Button>
          </WellnessCard>
        ) : (
          <WellnessCard
            title={t("home.profileSummary.title")}
            description={t("home.profileSummary.subtitle")}
            variant="glow"
            titleClassName="text-white"
            descriptionClassName="text-white/80"
            icon={(
              <div className="h-8 w-8 rounded-full bg-black/25 backdrop-blur-sm flex items-center justify-center text-white">
                {React.createElement(profileIcon, { className: "w-4 h-4" })}
              </div>
            )}
          >
            <div className="space-y-3">
              <p className="text-sm text-white/90">
                {t("home.profileSummary.identified")}{" "}
                <span className="font-semibold uppercase">{questionnaireResults.profile}</span>
              </p>
              {questionnaireResults.recommendations?.priority && (
                <p className="text-sm text-white/90">
                  {t("home.profileSummary.focus")} {" "}
                  <span className="font-medium">{questionnaireResults.recommendations.priority}</span>
                </p>
              )}
              {questionnaireResults.recommendations?.foods?.length > 0 && (
                <div>
                  <p className="text-xs text-white/80 mb-1">{t("home.profileSummary.recommendedFoods")}</p>
                  <div className="flex flex-wrap gap-1">
                    {questionnaireResults.recommendations.foods.slice(0, 5).map((food, idx) => (
                      <span key={idx} className="text-xs px-2 py-1 rounded-full border border-white/50 text-white/90">
                        + {food}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {questionnaireResults.recommendations?.avoid?.length > 0 && (
                <div>
                  <p className="text-xs text-white/80 mb-1">{t("home.profileSummary.avoidFoods")}</p>
                  <div className="flex flex-wrap gap-1">
                    {questionnaireResults.recommendations.avoid.slice(0, 6).map((food, idx) => (
                      <span key={idx} className="text-xs px-2 py-1 rounded-full border border-warning bg-warning text-black">
                        {food}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              <div className="pt-1 flex gap-2">
                <Button
                  size="sm"
                  variant="secondary"
                  className="bg-white text-primary hover:bg-white/90"
                  onClick={onViewResults}
                >
                  {t("home.profileSummary.viewReport")}
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  className="bg-white text-primary hover:bg-white/90"
                  onClick={onStartQuestionnaire}
                >
                  {t("home.profileSummary.editAnswers")}
                </Button>
              </div>
            </div>
          </WellnessCard>
        )}

        {progress && (
          <WellnessCard
            title={t("home.progress.title")}
            description={t("home.progress.subtitle")}
            variant="default"
            icon={<Flame className="w-5 h-5 text-primary" />}
          >
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl bg-primary/10 p-4">
                  <p className="text-xs font-semibold uppercase text-primary/70">
                    {t("home.progress.metric.challengeStreak")}
                  </p>
                  <p className="text-2xl font-bold text-primary">{progress.challengeStreak}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {formattedLastChallenge
                      ? t("home.progress.lastChallenge", { date: formattedLastChallenge })
                      : t("home.progress.lastChallengeEmpty")}
                  </p>
                </div>
                <div className="rounded-xl bg-muted/30 p-4">
                  <p className="text-xs font-semibold uppercase text-muted-foreground">
                    {t("home.progress.metric.routineStreak")}
                  </p>
                  <p className="text-2xl font-bold text-foreground">{progress.routineStreak}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {formattedLastRoutine
                      ? t("home.progress.lastRoutine", { date: formattedLastRoutine })
                      : t("home.progress.lastRoutineEmpty")}
                  </p>
                </div>
                <div className="rounded-xl bg-primary/5 p-4">
                  <p className="text-xs font-semibold uppercase text-primary/70">
                    {t("home.progress.metric.monthlyPlans")}
                  </p>
                  <p className="text-2xl font-bold text-primary">
                    {monthlySummary?.completions ?? 0}/{monthlyGoal}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {t("home.progress.planSummary", { remaining: monthlyRemaining })}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{t("home.progress.planPercentLabel")}</span>
                  <span className="text-primary font-semibold">{monthlyPercent}%</span>
                </div>
                <Progress value={monthlyPercent} className="h-2" />
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-xs text-muted-foreground">
                  <span>
                    {formattedMonthlyLabel
                      ? t("home.progress.monthlyLabel", { month: formattedMonthlyLabel })
                      : t("home.progress.monthlyPlaceholder")}
                  </span>
                  {monthlyUpdatedLabel && (
                    <span>{t("home.progress.updatedLabel", { date: monthlyUpdatedLabel })}</span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">{monthlyFocusMessage}</p>
                {monthlyMilestoneBadges.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {monthlyMilestoneBadges.map((item) => (
                      <Badge key={`monthly-${item.key}`} variant="outline">
                        {item.label}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase text-muted-foreground tracking-wide">
                  {t("home.progress.milestonesTitle")}
                </p>
                <div className="flex flex-wrap gap-2">
                  {progressMilestoneBadges.length > 0 ? (
                    progressMilestoneBadges.map((item) => (
                      <Badge key={item.key} variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                        {item.label}
                      </Badge>
                    ))
                  ) : (
                    <span className="text-xs text-muted-foreground">
                      {t("home.progress.milestonesEmpty")}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-2 sm:flex-row">
                {onGoToRoutine && (
                  <Button className="flex-1" size="sm" onClick={onGoToRoutine}>
                    {t("home.progress.ctaRoutine")}
                  </Button>
                )}
                <Button className="flex-1" size="sm" variant="outline" onClick={onGoToDiet}>
                  {t("home.progress.ctaPlan")}
                </Button>
              </div>
            </div>
          </WellnessCard>
        )}
        {questionnaireResults && (formattedWeight || formattedHeight || formattedBmi) && (
          <WellnessCard
            title={t("home.bodyData.title")}
            description={t("home.bodyData.subtitle")}
            variant="success"
            icon={<CheckCircle className="w-5 h-5" />}
          >
            <div className="grid gap-4 sm:grid-cols-3 text-center">
              {formattedWeight && (
                <div className="rounded-lg bg-success text-white py-3">
                  <p className="text-xs uppercase tracking-wide text-white/80">{t("home.bodyData.weight")}</p>
                  <p className="text-lg font-semibold text-white">{formattedWeight}</p>
                </div>
              )}
              {formattedHeight && (
                <div className="rounded-lg bg-success text-white py-3">
                  <p className="text-xs uppercase tracking-wide text-white/80">{t("home.bodyData.height")}</p>
                  <p className="text-lg font-semibold text-white">{formattedHeight}</p>
                </div>
              )}
              {formattedBmi && (
                <div className="rounded-lg bg-success text-white py-3">
                  <p className="text-xs uppercase tracking-wide text-white/80">{t("home.bodyData.bmi")}</p>
                  <p className="text-lg font-semibold text-white">{formattedBmi}</p>
                </div>
              )}
            </div>
          </WellnessCard>
        )}

        <WellnessCard
          title={t("home.routineCard.title")}
          description={t("home.routineCard.subtitle")}
          variant="default"
          icon={<Timer className="w-5 h-5" />}
        >
          <div className="space-y-4">
            {routineProgress.map(({ period, value }) => {
              const config = routineConfig[period];
              const Icon = config.icon;
              return (
                <div key={period} className="space-y-2">
                  <div className="flex items-center justify-between text-sm text-foreground">
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4 text-primary" />
                      <span className="font-medium">{t(config.labelKey)}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">{value}%</span>
                  </div>
                  <Progress value={value} className="h-2" />
                </div>
              );
            })}
            <div className="pt-1">
              <Button size="sm" variant="outline" className="w-full" onClick={onGoToRoutine}>
                {t("home.routineCard.cta")}
              </Button>
            </div>
          </div>
        </WellnessCard>

        {questionnaireResults && (
          <WellnessCard
            title={t("home.nextAction.title")}
            description={t("home.nextAction.subtitle")}
            variant="success"
            icon={<Utensils className="w-5 h-5" />}
          >
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">
                {t("home.profileSummary.identified")}{" "}
                <span className="font-semibold uppercase">{questionnaireResults.profile}</span>
              </p>
              <div className="flex flex-col sm:flex-row gap-2">
                <Button size="sm" className="flex-1" onClick={onGoToDiet}>
                  {t("home.nextAction.openDiet")}
                </Button>
                <Button size="sm" variant="outline" className="flex-1" onClick={onViewResults}>
                  {t("home.profileSummary.viewReport")}
                </Button>
              </div>
            </div>
          </WellnessCard>
        )}

        <WellnessCard
          title={t("home.causes.title")}
          description={t("home.causes.subtitle")}
          icon={<Heart className="w-5 h-5" />}
          variant="success"
        >
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-success text-white">
              <CheckCircle className="w-5 h-5 flex-shrink-0 text-white" />
              <div>
                <p className="font-medium text-sm">{t("home.causes.intolerances.title")}</p>
                <p className="text-xs text-white/80">{t("home.causes.intolerances.subtitle")}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-warning/10">
              <AlertTriangle className="w-5 h-5 text-warning flex-shrink-0" />
              <div>
                <p className="font-medium text-sm">{t("home.causes.microbiota.title")}</p>
                <p className="text-xs text-muted-foreground">{t("home.causes.microbiota.subtitle")}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-primary/10">
              <Heart className="w-5 h-5 text-primary flex-shrink-0" />
              <div>
                <p className="font-medium text-sm">{t("home.causes.emotions.title")}</p>
                <p className="text-xs text-muted-foreground">{t("home.causes.emotions.subtitle")}</p>
              </div>
            </div>
          </div>
        </WellnessCard>

        <WellnessCard
          title={t("home.tips.title")}
          description={t("home.tips.subtitle")}
          icon={<Sparkles className="w-5 h-5" />}
        >
          <div className="grid grid-cols-1 gap-2">
            {quickTips.map((tip, index) => {
              const TipIcon = tip.icon;
              return (
                <div
                  key={tip.text + index}
                  className="flex items-center gap-3 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-wellness"
                >
                  <TipIcon className="h-5 w-5 text-primary" />
                  <p className="text-sm font-medium flex-1 text-foreground">{tip.text}</p>
                </div>
              );
            })}
          </div>
        </WellnessCard>

        <div className="text-center space-y-4 p-6 rounded-xl bg-gradient-wellness text-white">
          <h3 className="text-lg font-semibold">{t("home.cta.title")}</h3>
          <p className="text-sm opacity-90">{t("home.cta.subtitle")}</p>
          <div className="flex gap-3 justify-center pt-2">
            <Button variant="secondary" size="sm" className="bg-white text-primary hover:bg-white/90" onClick={onGoToDiet}>
              {t("home.cta.openDiet")}
            </Button>
            {questionnaireResults && (
              <Button variant="outline" size="sm" className="border-white text-white hover:bg-white/10" onClick={onViewResults}>
                {t("home.profileSummary.viewReport")}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeScreen;
