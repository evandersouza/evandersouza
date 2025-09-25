import React, { useMemo, useState } from "react";
import { WellnessCard } from "../ui/card-wellness";
import { Button } from "../ui/button";
import { Progress } from "../ui/progress";
import { Badge } from "../ui/badge";
import { Calendar, CheckCircle, Target, Lightbulb, Heart, Trophy } from "lucide-react";
import { useTranslation } from "@/context/LanguageContext";

type ChallengeDayConfig = {
  day: number;
  titleKey: string;
  habitKey: string;
  tipKey: string;
  reflectionKey: string;
};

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
  const { t } = useTranslation();
  const [completedDays, setCompletedDays] = useState<number[]>([]);

  const completionPercentage = Math.round((completedDays.length / challengeDays.length) * 100);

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
    () => localizedDays.find((day) => !completedDays.includes(day.day)),
    [completedDays, localizedDays]
  );

  const toggleDay = (day: number) => {
    setCompletedDays((prev) =>
      prev.includes(day) ? prev.filter((id) => id !== day) : [...prev, day]
    );
  };

  return (
    <div className="min-h-screen bg-gradient-soft pb-20">
      <div className="p-6 space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-bold text-foreground">{t("challenge.title")}</h1>
          <p className="text-muted-foreground">{t("challenge.subtitle")}</p>
        </div>

        <WellnessCard
          title={t("challenge.progress.title")}
          description={t("challenge.progress.description", {
            done: completedDays.length,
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
                {completedDays.length === localizedDays.length
                  ? t("challenge.progress.completedAll")
                  : t("challenge.progress.remaining", {
                      remaining: localizedDays.length - completedDays.length,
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
              <Button className="w-full" onClick={() => toggleDay(nextDay.day)}>
                <CheckCircle className="w-4 h-4 mr-2" />
                {t("challenge.today.markCompleted", { day: nextDay.day })}
              </Button>
            </div>
          </WellnessCard>
        )}

        <div className="space-y-4">
          {localizedDays.map((day) => {
            const isCompleted = completedDays.includes(day.day);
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
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full"
                        onClick={() => toggleDay(day.day)}
                      >
                        {t("challenge.dayCard.unmark", { day: day.day })}
                      </Button>
                    ) : (
                      <Button
                        variant={isNext ? "default" : "outline"}
                        size="sm"
                        className="w-full"
                        onClick={() => toggleDay(day.day)}
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        {t("challenge.dayCard.complete", { day: day.day })}
                      </Button>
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
            {completedDays.length > 0 && (
              <Badge variant="secondary">
                {t("challenge.finalMessage.progress", { count: completedDays.length })}
              </Badge>
            )}
          </div>
        </WellnessCard>
      </div>
    </div>
  );
};

export default ChallengeScreen;
