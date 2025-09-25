import React, { useMemo, useState } from "react";
import { WellnessCard } from "../ui/card-wellness";
import { Button } from "../ui/button";
import { Progress } from "../ui/progress";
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

const RoutineScreen: React.FC = () => {
  const { t } = useTranslation();
  const [completedHabits, setCompletedHabits] = useState<string[]>([]);

  const toggleHabit = (habitId: string) => {
    setCompletedHabits((prev) =>
      prev.includes(habitId)
        ? prev.filter((id) => id !== habitId)
        : [...prev, habitId]
    );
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
          <div className="space-y-3">
            <Progress value={completionPercentage} className="w-full" />
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">{t("routine.progress.completed", { percent: completionPercentage })}</span>
              <span className="text-primary font-medium">{t("routine.progress.encouragement")}</span>
            </div>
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
