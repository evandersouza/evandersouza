import React, { useMemo, useState } from "react";
import { WellnessCard } from "../ui/card-wellness";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Sparkles, Utensils, CheckCircle, X } from "lucide-react";
import { QuestionnaireResults } from "@/types/questionnaire";
import { useTranslation } from "@/context/LanguageContext";

interface DietScreenProps {
  results: QuestionnaireResults | null;
  onStartQuestionnaire: () => void;
  onViewResults: () => void;
}

const DietScreen: React.FC<DietScreenProps> = ({ results, onStartQuestionnaire, onViewResults }) => {
  const { t } = useTranslation();
  const [selectedMealId, setSelectedMealId] = useState<string | null>(null);

  const badgeLabel = useMemo(() => (count: number) => t("diet.plan.optionsCount", { count }), [t]);

  if (!results) {
    return (
      <div className="min-h-screen bg-gradient-soft pb-20">
        <div className="p-6 h-full flex flex-col items-center justify-center text-center space-y-6">
          <WellnessCard
            title={t("diet.empty.title")}
            description={t("diet.empty.description")}
            variant="glow"
            icon={<Sparkles className="w-5 h-5" />}
            className="max-w-xl"
          >
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">{t("diet.empty.helper")}</p>
              <Button size="lg" onClick={onStartQuestionnaire}>
                {t("diet.empty.cta")}
              </Button>
            </div>
          </WellnessCard>
        </div>
      </div>
    );
  }

  const selectedMeal = selectedMealId ? results.dietPlan.meals.find((meal) => meal.id === selectedMealId) ?? null : null;

  return (
    <div className="min-h-screen bg-gradient-soft pb-20">
      <div className="p-6 space-y-6">
        <WellnessCard
          title={t("diet.plan.title")}
          description={results.dietPlan.focus}
          variant="glow"
          icon={<Utensils className="w-5 h-5" />}
          titleClassName="text-white"
          descriptionClassName="text-white/80"
        >
          <div className="space-y-3">
            <p className="text-sm text-white/80">
              {t("home.profileSummary.identified")}{" "}
              <span className="font-semibold uppercase">{results.profile}</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {results.recommendations.foods.slice(0, 4).map((item, index) => (
                <Badge key={index} variant="outline" className="border-white/60 text-white">
                  + {item}
                </Badge>
              ))}
            </div>
            <div className="flex gap-2">
              <Button size="sm" onClick={onViewResults}>
                {t("home.profileSummary.viewReport")}
              </Button>
            </div>
          </div>
        </WellnessCard>

        {results.dietPlan.meals.map((meal) => (
          <WellnessCard
            key={meal.id}
            title={meal.name}
            description={meal.guidance}
            variant="success"
            icon={<CheckCircle className="w-5 h-5" />}
          >
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                {meal.options[0]?.benefit && (
                  <Badge variant="outline" className="text-xs">{meal.options[0].benefit}</Badge>
                )}
                <Badge variant="secondary" className="text-xs">{badgeLabel(meal.options.length)}</Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                {t("diet.plan.examplePrefix")} {meal.options[0]?.items.slice(0, 2).map((item) => `${item.quantity} ${item.ingredient}`).join(", ")}...
              </p>
              <div className="pt-1">
                <Button size="sm" className="w-full" onClick={() => setSelectedMealId(meal.id)}>
                  {t("diet.plan.viewMeal")}
                </Button>
              </div>
            </div>
          </WellnessCard>
        ))}

        <WellnessCard
          title={t("diet.notes.title")}
          description={t("diet.notes.subtitle")}
          variant="outline"
        >
          <ul className="list-disc pl-5 space-y-2 text-sm text-muted-foreground">
            {results.dietPlan.notes.map((note, index) => (
              <li key={index}>{note}</li>
            ))}
          </ul>
        </WellnessCard>
      </div>

      {selectedMeal && (
        <div className="fixed inset-0 z-60 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setSelectedMealId(null)}>
          <div className="relative w-full max-w-2xl max-h-[80vh] overflow-y-auto pb-4" onClick={(event) => event.stopPropagation()}>
            <button
              aria-label={t("common.close")}
              className="absolute top-2 right-2 z-10 rounded-full p-2 bg-black/40 text-white hover:bg-black/60 transition"
              onClick={() => setSelectedMealId(null)}
            >
              <X className="w-5 h-5" />
            </button>
            <WellnessCard
              title={selectedMeal.name}
              description={selectedMeal.guidance}
              variant="glow"
              icon={<CheckCircle className="w-5 h-5" />}
              titleClassName="text-white"
              descriptionClassName="text-white/80"
            >
              <div className="space-y-4">
                {selectedMeal.options.map((option, index) => (
                  <div key={`${selectedMeal.id}-${index}`} className="rounded-xl border bg-background/60 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-sm font-semibold">{t("diet.modal.optionTitle", { index: index + 1, title: option.title })}</h4>
                      {option.benefit && (
                        <Badge variant="outline" className="text-xs">{option.benefit}</Badge>
                      )}
                    </div>
                    <ul className="mt-2 space-y-1 text-sm">
                      {option.items.map((item, itemIndex) => (
                        <li key={`${selectedMeal.id}-${index}-item-${itemIndex}`} className="flex gap-2">
                          <span className="font-semibold text-primary min-w-[90px]">{item.quantity}</span>
                          <span className="flex-1">{item.ingredient}</span>
                        </li>
                      ))}
                    </ul>
                    {option.tip && (
                      <p className="mt-3 text-xs italic text-muted-foreground">{option.tip}</p>
                    )}
                  </div>
                ))}
              </div>

              {selectedMeal.nutrition && (
                <div className="grid grid-cols-4 gap-2 text-center text-slate-900">
                  {[{
                    label: t("results.nutrition.calories"),
                    value: `${selectedMeal.nutrition.calories} kcal`,
                  },
                  {
                    label: t("results.nutrition.protein"),
                    value: selectedMeal.nutrition.protein,
                  },
                  {
                    label: t("results.nutrition.carbs"),
                    value: selectedMeal.nutrition.carbs,
                  },
                  {
                    label: t("results.nutrition.fat"),
                    value: selectedMeal.nutrition.fat,
                  }].map((item, idx) => (
                    <div
                      key={`${selectedMeal.id}-nutrition-${idx}`}
                      className="rounded-lg border border-white/50 p-3 shadow-sm"
                      style={{ background: "linear-gradient(to bottom, #FFFFFFcc, #FFF9E0)" }}
                    >
                      <p className="text-xs text-slate-600">{item.label}</p>
                      <p className="text-sm font-semibold">{item.value}</p>
                    </div>
                  ))}
                </div>
              )}

              <div>
                <h4 className="text-sm font-semibold mb-2">{t("diet.modal.section.ingredients")}</h4>
                <ul className="list-disc pl-5 space-y-1 text-sm text-slate-600">
                  {selectedMeal.ingredients.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-semibold mb-2">{t("diet.modal.section.instructions")}</h4>
                <ol className="list-decimal pl-5 space-y-1 text-sm text-slate-600">
                  {selectedMeal.instructions.map((step, idx) => (
                    <li key={idx}>{step}</li>
                  ))}
                </ol>
              </div>
            </WellnessCard>
          </div>
        </div>
      )}
    </div>
  );
};

export default DietScreen;
