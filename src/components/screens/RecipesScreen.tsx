import React, { useMemo, useState } from "react";
import { WellnessCard } from "../ui/card-wellness";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Heart, Clock, Users, Star, X } from "lucide-react";
import { useTranslation } from "@/context/LanguageContext";

type RecipeCategory = "breakfast" | "lunch" | "dinner" | "snack" | "dessert";

type RecipeDifficulty = "easy" | "medium" | "hard";

type Recipe = {
  id: string;
  title: string;
  description: string;
  category: RecipeCategory;
  prepTime: string;
  servings: number;
  difficulty: RecipeDifficulty;
  ingredients: string[];
  instructions: string[];
  benefits: string[];
  image: string;
  isFavorite: boolean;
  nutrition?: {
    calories: number;
    protein: string;
    carbs: string;
    fat: string;
  };
};

type RecipeFilter = "all" | RecipeCategory;

type FilterConfig = {
  id: RecipeFilter;
};

type NutritionStat = {
  labelKey: string;
  value: string;
};

const filterConfig: FilterConfig[] = [
  { id: "all" },
  { id: "breakfast" },
  { id: "lunch" },
  { id: "dinner" },
  { id: "snack" },
  { id: "dessert" },
];

const recipes: Recipe[] = [
  {
    id: "1",
    title: "Smoothie Verde Digestivo",
    description: "Bebida rica em fibras e enzimas digestivas",
    category: "breakfast",
    prepTime: "5 min",
    servings: 1,
    difficulty: "easy",
    ingredients: [
      "1/2 maca verde",
      "1 folha de couve",
      "1 colher de sopa de linhaca",
      "1 pedaco pequeno de gengibre",
      "200ml de agua de coco",
    ],
    instructions: [
      "Lave bem a maca e a couve",
      "Corte em pedacos pequenos",
      "Bata tudo no liquidificador por 2 minutos",
      "Sirva imediatamente",
    ],
    benefits: ["Rica em fibras", "Anti-inflamatorio", "Facilita digestao"],
    image: "SM",
    isFavorite: false,
    nutrition: { calories: 180, protein: "4g", carbs: "28g", fat: "6g" },
  },
  {
    id: "2",
    title: "Sopa de Abobora com Curcuma",
    description: "Sopa cremosa e anti-inflamatoria",
    category: "dinner",
    prepTime: "30 min",
    servings: 4,
    difficulty: "easy",
    ingredients: [
      "500g de abobora",
      "1 cebola media",
      "2 dentes de alho",
      "1 colher de cha de curcuma",
      "1 colher de sopa de azeite",
      "500ml de caldo de legumes",
    ],
    instructions: [
      "Refogue a cebola e alho no azeite",
      "Adicione a abobora em cubos",
      "Acrescente o caldo e cozinhe por 20 minutos",
      "Bata no liquidificador com a curcuma",
      "Tempere a gosto e sirva quente",
    ],
    benefits: ["Anti-inflamatorio", "Rico em betacaroteno", "Facil digestao"],
    image: "SO",
    isFavorite: false,
    nutrition: { calories: 140, protein: "3g", carbs: "20g", fat: "5g" },
  },
  {
    id: "3",
    title: "Pudim de Chia com Manga",
    description: "Sobremesa saudavel rica em omega-3",
    category: "dessert",
    prepTime: "10 min + 4h geladeira",
    servings: 2,
    difficulty: "easy",
    ingredients: [
      "3 colheres de sopa de chia",
      "200ml de leite de coco",
      "1 manga madura",
      "1 colher de sopa de mel",
      "Canela a gosto",
    ],
    instructions: [
      "Misture a chia com o leite de coco",
      "Deixe descansar por 15 minutos",
      "Mexa novamente para evitar grumos",
      "Leve a geladeira por 4 horas",
      "Sirva com manga em cubos e canela",
    ],
    benefits: ["Rico em fibras", "Omega-3", "Probiotico"],
    image: "PD",
    isFavorite: false,
    nutrition: { calories: 220, protein: "6g", carbs: "26g", fat: "10g" },
  },
  {
    id: "4",
    title: "Salada de Quinoa Colorida",
    description: "Refeicao completa e nutritiva",
    category: "lunch",
    prepTime: "25 min",
    servings: 3,
    difficulty: "medium",
    ingredients: [
      "1 xicara de quinoa",
      "1/2 pepino",
      "1 tomate",
      "1/4 de cebola roxa",
      "Folhas de hortela",
      "2 colheres de sopa de azeite",
      "Suco de 1 limao",
    ],
    instructions: [
      "Cozinhe a quinoa conforme instrucoes da embalagem",
      "Deixe esfriar completamente",
      "Corte todos os vegetais em cubos pequenos",
      "Misture tudo em uma tigela",
      "Tempere com azeite, limao e sal",
    ],
    benefits: ["Proteina completa", "Rico em fibras", "Anti-oxidante"],
    image: "SD",
    isFavorite: false,
    nutrition: { calories: 320, protein: "9g", carbs: "38g", fat: "12g" },
  },
];

const difficultyColors: Record<RecipeDifficulty, string> = {
  easy: "bg-success text-white",
  medium: "bg-warning/10 text-warning",
  hard: "bg-destructive/10 text-destructive",
};

const RecipesScreen: React.FC = () => {
  const { t } = useTranslation();
  const [filter, setFilter] = useState<RecipeFilter>("all");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  const filterLabels = useMemo(() => ({
    all: t("recipes.filter.all"),
    breakfast: t("recipes.filter.breakfast"),
    lunch: t("recipes.filter.lunch"),
    dinner: t("recipes.filter.dinner"),
    snack: t("recipes.filter.snack"),
    dessert: t("recipes.filter.dessert"),
  }), [t]);

  const difficultyLabels = useMemo(() => ({
    easy: t("recipes.difficulty.easy"),
    medium: t("recipes.difficulty.medium"),
    hard: t("recipes.difficulty.hard"),
  }), [t]);

  const filteredRecipes = useMemo(
    () => recipes.filter((recipe) => filter === "all" || recipe.category === filter),
    [filter]
  );

  const toggleFavorite = (recipeId: string) => {
    setFavorites((prev) =>
      prev.includes(recipeId)
        ? prev.filter((id) => id !== recipeId)
        : [...prev, recipeId]
    );
  };

  const renderNutrition = (recipe: Recipe): NutritionStat[] | null => {
    if (!recipe.nutrition) return null;
    return [
      {
        labelKey: "results.nutrition.calories",
        value: `${recipe.nutrition.calories} kcal`,
      },
      {
        labelKey: "results.nutrition.protein",
        value: recipe.nutrition.protein,
      },
      {
        labelKey: "results.nutrition.carbs",
        value: recipe.nutrition.carbs,
      },
      {
        labelKey: "results.nutrition.fat",
        value: recipe.nutrition.fat,
      },
    ];
  };

  return (
    <div className="min-h-screen bg-gradient-soft pb-20">
      <div className="p-6 space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-bold text-foreground">{t("recipes.title")}</h1>
          <p className="text-slate-600">{t("recipes.subtitle")}</p>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2">
          {filterConfig.map((option) => (
            <Button
              key={option.id}
              variant={filter === option.id ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter(option.id)}
              className="flex-shrink-0"
            >
              {filterLabels[option.id]}
            </Button>
          ))}
        </div>

        {favorites.length > 0 && (
          <WellnessCard
            title={t("recipes.favorites.title")}
            description={t("recipes.favorites.description", { count: favorites.length })}
            variant="glow"
            icon={<Heart className="w-5 h-5" />}
          >
            <Button size="sm" variant="outline">
              {t("recipes.favorites.button")}
            </Button>
          </WellnessCard>
        )}

        <div className="space-y-4">
          {filteredRecipes.map((recipe) => (
            <WellnessCard
              key={recipe.id}
              title={recipe.title}
              description={recipe.description}
              variant="default"
              icon={<span className="text-2xl">{recipe.image}</span>}
            >
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  <Badge
                    variant="outline"
                    className={difficultyColors[recipe.difficulty]}
                  >
                    {difficultyLabels[recipe.difficulty]}
                  </Badge>
                  <div className="flex items-center gap-1 text-sm text-slate-600">
                    <Clock className="w-3 h-3" />
                    {recipe.prepTime}
                  </div>
                  <div className="flex items-center gap-1 text-sm text-slate-600">
                    <Users className="w-3 h-3" />
                    {t("recipes.card.servings", { count: recipe.servings })}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-medium mb-2">{t("recipes.card.benefits")}</h4>
                  <div className="flex flex-wrap gap-1">
                    {recipe.benefits.map((benefit, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {benefit}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-medium mb-2">{t("recipes.card.mainIngredients")}</h4>
                  <p className="text-sm text-slate-600">
                    {recipe.ingredients.slice(0, 3).join(", ")}
                    {recipe.ingredients.length > 3 && "..."}
                  </p>
                </div>

                <div className="flex gap-2 pt-2">
                  <Button
                    size="sm"
                    className="flex-1"
                    onClick={() => setSelectedRecipe(recipe)}
                  >
                    {t("recipes.card.viewFull")}
                  </Button>
                  <Button
                    size="sm"
                    variant={favorites.includes(recipe.id) ? "default" : "outline"}
                    onClick={() => toggleFavorite(recipe.id)}
                  >
                    <Heart className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </WellnessCard>
          ))}
        </div>

        <WellnessCard
          title={t("recipes.share.title")}
          description={t("recipes.share.subtitle")}
          variant="glow"
          icon={<Star className="w-5 h-5" />}
        >
          <div className="text-center space-y-3">
            <div className="text-3xl">***</div>
            <p className="text-sm text-slate-700">
              {t("recipes.share.cta")}
            </p>
          </div>
        </WellnessCard>
      </div>

      {selectedRecipe && (
        <div
          className="fixed inset-0 z-60 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedRecipe(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              aria-label={t("common.close")}
              className="absolute top-3 right-3 z-10 rounded-full p-2 bg-black/30 text-white hover:bg-black/50 transition"
              onClick={() => setSelectedRecipe(null)}
            >
              <X className="w-5 h-5" />
            </button>
            <WellnessCard
              title={selectedRecipe.title}
              description={selectedRecipe.description}
              icon={<span className="text-2xl">{selectedRecipe.image}</span>}
              variant="default"
              hover={false}
              titleClassName="text-slate-900"
              descriptionClassName="text-slate-600"
              className="overflow-hidden !bg-[linear-gradient(to_bottom,#B7E0C2,#FFF9E0)] !border-none shadow-2xl"
            >
              <div className="space-y-4 text-slate-900">
                <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
                  <Badge variant="outline" className="bg-success text-white">
                    {difficultyLabels[selectedRecipe.difficulty]}
                  </Badge>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {selectedRecipe.prepTime}
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    {t("recipes.card.servings", { count: selectedRecipe.servings })}
                  </div>
                </div>

                {renderNutrition(selectedRecipe)?.length ? (
                  <div className="grid grid-cols-4 gap-2 text-center text-slate-900">
                    {renderNutrition(selectedRecipe)!.map((item, index) => (
                      <div
                        key={`${selectedRecipe.id}-nutrition-${index}`}
                        className="rounded-lg border border-white/50 p-3 shadow-sm"
                        style={{ background: "linear-gradient(to bottom, #FFFFFFcc, #FFF9E0)" }}
                      >
                        <p className="text-xs text-slate-600">{t(item.labelKey)}</p>
                        <p className="text-sm font-semibold">{item.value}</p>
                      </div>
                    ))}
                  </div>
                ) : null}

                <div>
                  <h4 className="text-sm font-semibold mb-2">{t("recipes.modal.ingredients")}</h4>
                  <ul className="list-disc pl-5 space-y-1 text-sm text-slate-600">
                    {selectedRecipe.ingredients.map((item, index) => (
                      <li key={`${selectedRecipe.id}-ingredient-${index}`}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-semibold mb-2">{t("recipes.modal.instructions")}</h4>
                  <ol className="list-decimal pl-5 space-y-1 text-sm text-slate-600">
                    {selectedRecipe.instructions.map((step, index) => (
                      <li key={`${selectedRecipe.id}-instruction-${index}`}>{step}</li>
                    ))}
                  </ol>
                </div>
              </div>
            </WellnessCard>
          </div>
        </div>
      )}
    </div>
  );
};

export default RecipesScreen;
