import React, { useMemo } from "react";
import { WellnessCard } from "../ui/card-wellness";
import { Button } from "../ui/button";
import { Badge, type BadgeProps } from "../ui/badge";
import {
  CheckCircle,
  AlertTriangle,
  Target,
  Sparkles,
  Heart,
  X,
  Download,
  Share,
  Utensils,
  Flower2,
  Leaf,
} from "lucide-react";
import { useTranslation } from "@/context/LanguageContext";
import { QuestionnaireResults } from "@/types/questionnaire";

interface ResultsDisplayProps {
  results: QuestionnaireResults;
  onClose: () => void;
  onStartJourney: () => void;
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ results, onClose, onStartJourney }) => {
  const { t } = useTranslation();

  const profileMap = useMemo(
    () => ({
      sensitive: {
        title: t("results.profile.sensitive.title"),
        description: t("results.profile.sensitive.description"),
        Icon: Flower2,
        badgeVariant: "destructive" as BadgeProps["variant"],
      },
      moderate: {
        title: t("results.profile.moderate.title"),
        description: t("results.profile.moderate.description"),
        Icon: Heart,
        badgeVariant: "default" as BadgeProps["variant"],
      },
      balanced: {
        title: t("results.profile.balanced.title"),
        description: t("results.profile.balanced.description"),
        Icon: Leaf,
        badgeVariant: "secondary" as BadgeProps["variant"],
      },
    }),
    [t]
  );

  const profileInfo = profileMap[results.profile];

  return (
    <div className="fixed inset-0 bg-background/95 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto space-y-4">
        <button
          onClick={onClose}
          aria-label={t("common.close")}
          className="absolute top-2 right-2 z-10 rounded-full p-2 bg-black/40 text-white hover:bg-black/60 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <WellnessCard
          title={t("results.header.title")}
          description={t("results.header.subtitle")}
          variant="glow"
          icon={<Sparkles className="w-5 h-5" />}
          titleClassName="text-white"
          descriptionClassName="text-white/80"
        >
          <div className="text-center space-y-4 text-white">
            <div className="mx-auto h-16 w-16 rounded-full bg-black/25 backdrop-blur-sm flex items-center justify-center shadow-inner">
              <profileInfo.Icon className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">{profileInfo.title}</h2>
              <p className="text-white/80">{profileInfo.description}</p>
            </div>
            <Badge variant={profileInfo.badgeVariant} className="text-base px-4 py-2">
              {profileInfo.title}
            </Badge>
          </div>
        </WellnessCard>

        <WellnessCard
          title={t("results.focus.title")}
          description={t("results.focus.subtitle")}
          variant="success"
          icon={<Target className="w-5 h-5" />}
        >
          <div className="text-center p-4 bg-success text-white rounded-lg">
            <p className="font-medium text-white">{results.recommendations.priority}</p>
          </div>
        </WellnessCard>

        <div className="grid gap-4">
          <WellnessCard
            title={t("results.foods.recommended.title")}
            description={t("results.foods.recommended.subtitle")}
            variant="success"
            icon={<CheckCircle className="w-5 h-5" />}
          >
            <div className="flex flex-wrap gap-2">
              {results.recommendations.foods.map((food, index) => (
                <Badge key={`food-${index}`} variant="secondary" className="justify-center p-2 text-xs">
                  + {food}
                </Badge>
              ))}
            </div>
          </WellnessCard>

          <WellnessCard
            title={t("results.foods.avoid.title")}
            description={t("results.foods.avoid.subtitle")}
            variant="warning"
            icon={<AlertTriangle className="w-5 h-5" />}
          >
            <div className="space-y-2">
              {results.recommendations.avoid.map((item, index) => (
                <div key={`avoid-${index}`} className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-warning" />
                  <span className="text-sm">{item}</span>
                </div>
              ))}
            </div>
          </WellnessCard>
        </div>

        <WellnessCard
          title={t("results.habits.title")}
          description={t("results.habits.subtitle")}
          icon={<Heart className="w-5 h-5" />}
        >
          <ul className="list-disc pl-4 space-y-1 text-sm text-muted-foreground">
            {results.recommendations.habits.map((habit, index) => (
              <li key={`habit-${index}`}>{habit}</li>
            ))}
          </ul>
        </WellnessCard>

        <WellnessCard
          title={t("results.dietPlan.title")}
          description={t("results.dietPlan.subtitle")}
          icon={<Utensils className="w-5 h-5" />}
          variant="glow"
          titleClassName="text-white"
          descriptionClassName="text-white/80"
        >
          <div className="space-y-4">
            {results.dietPlan.meals.map((meal) => (
              <div key={meal.id} className="rounded-xl border bg-card/70 p-4 shadow-soft space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h4 className="text-base font-semibold text-foreground">{meal.name}</h4>
                    <p className="text-sm text-muted-foreground">{meal.guidance}</p>
                  </div>
                </div>
                <div className="grid gap-3">
                  {meal.options.map((option, index) => (
                    <div key={`${meal.id}-${index}`} className="rounded-lg border border-border/60 bg-background/80 p-3">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                          {t("results.dietPlan.optionLabel", { index: index + 1, title: option.title })}
                        </p>
                        {option.benefit && (
                          <Badge variant="outline" className="text-xs">
                            {option.benefit}
                          </Badge>
                        )}
                      </div>
                      <ul className="mt-2 list-disc space-y-1 pl-4 text-sm">
                        {option.items.map((item, itemIndex) => (
                          <li key={`${meal.id}-${index}-item-${itemIndex}`}>
                            <span className="font-semibold text-primary">{item.quantity}</span> {item.ingredient}
                          </li>
                        ))}
                      </ul>
                      {option.tip && (
                        <p className="mt-2 text-xs italic text-muted-foreground">{option.tip}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {results.dietPlan.notes.length > 0 && (
            <div className="mt-4 space-y-2">
              <h4 className="text-sm font-semibold text-white">{t("results.dietPlan.notesHeading")}</h4>
              <ul className="list-disc space-y-1 pl-4 text-sm text-white/80">
                {results.dietPlan.notes.map((note, index) => (
                  <li key={`note-${index}`}>{note}</li>
                ))}
              </ul>
            </div>
          )}
        </WellnessCard>

        {(results.symptoms.length > 0 || results.intolerances.length > 0) && (
          <WellnessCard
            title={t("results.alerts.title")}
            description={t("results.alerts.subtitle")}
          >
            {results.symptoms.length > 0 && (
              <div className="mb-4">
                <h4 className="font-medium text-sm mb-2">{t("results.alerts.symptomsHeading")}</h4>
                <div className="flex flex-wrap gap-1">
                  {results.symptoms.map((symptom, index) => (
                    <Badge key={`symptom-${index}`} variant="outline" className="text-xs">
                      {symptom}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {results.intolerances.length > 0 && (
              <div>
                <h4 className="font-medium text-sm mb-2">{t("results.alerts.intolerancesHeading")}</h4>
                <div className="flex flex-wrap gap-1">
                  {results.intolerances.map((intolerance, index) => (
                    <Badge key={`intolerance-${index}`} variant="destructive" className="text-xs">
                      {intolerance}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </WellnessCard>
        )}

        <WellnessCard
          title={t("results.cta.title")}
          description={t("results.cta.subtitle")}
          variant="glow"
          titleClassName="text-white"
          descriptionClassName="text-white/80"
        >
          <div className="space-y-3">
            <Button onClick={onStartJourney} className="w-full text-base py-6">
              <Sparkles className="w-5 h-5 mr-2" />
              {t("results.cta.applyPlan")}
            </Button>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" onClick={onClose}>
                {t("common.close")}
              </Button>
              <Button variant="outline" size="sm" className="flex-1" disabled>
                <Download className="w-4 h-4 mr-2" />
                {t("results.actions.download")}
              </Button>
              <Button variant="outline" size="sm" className="flex-1" disabled>
                <Share className="w-4 h-4 mr-2" />
                {t("results.actions.share")}
              </Button>
            </div>
          </div>
        </WellnessCard>
      </div>
    </div>
  );
};

export { ResultsDisplay };
