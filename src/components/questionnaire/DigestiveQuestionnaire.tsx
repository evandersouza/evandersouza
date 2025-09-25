import React, { useMemo, useState } from "react";
import { WellnessCard } from "../ui/card-wellness";
import { Button } from "../ui/button";
import { Progress } from "../ui/progress";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Checkbox } from "../ui/checkbox";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { useTranslation } from "@/context/LanguageContext";
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  AlertTriangle,
  Sparkles,
  Target,
} from "lucide-react";

import {
  QuestionnaireResults,
  QuestionnaireRecommendations,
  DietPlan,
  DietOption,
  DietOptionItem,
} from "@/types/questionnaire";

interface QuestionOption {
  value: string;
  label: string;
  weight: number;
}

interface Question {
  id: string;
  type: "single" | "multiple" | "scale" | "input";
  question: string;
  description?: string;
  options?: QuestionOption[];
  placeholder?: string;
  inputType?: "number" | "text";
  suffix?: string;
}

interface QuestionOptionTemplate {
  value: string;
  labelKey: string;
  weight: number;
}

interface QuestionTemplate {
  id: string;
  type: "single" | "multiple" | "scale" | "input";
  questionKey: string;
  descriptionKey?: string;
  options?: QuestionOptionTemplate[];
  placeholderKey?: string;
  inputType?: "number" | "text";
  suffixKey?: string;
}

const questionTemplates: QuestionTemplate[] = [
  {
    id: "symptoms",
    type: "multiple",
    questionKey: "questionnaire.questions.symptoms.question",
    descriptionKey: "questionnaire.questions.symptoms.description",
    options: [
      { value: "bloating", labelKey: "questionnaire.questions.symptoms.options.bloating", weight: 3 },
      { value: "gas", labelKey: "questionnaire.questions.symptoms.options.gas", weight: 2 },
      { value: "pain", labelKey: "questionnaire.questions.symptoms.options.pain", weight: 4 },
      { value: "irregular", labelKey: "questionnaire.questions.symptoms.options.irregular", weight: 3 },
      { value: "fatigue", labelKey: "questionnaire.questions.symptoms.options.fatigue", weight: 2 },
      { value: "none", labelKey: "questionnaire.questions.symptoms.options.none", weight: 0 },
    ],
  },
  {
    id: "eating_habits",
    type: "single",
    questionKey: "questionnaire.questions.eatingHabits.question",
    options: [
      { value: "fast", labelKey: "questionnaire.questions.eatingHabits.options.fast", weight: 4 },
      { value: "irregular", labelKey: "questionnaire.questions.eatingHabits.options.irregular", weight: 3 },
      { value: "moderate", labelKey: "questionnaire.questions.eatingHabits.options.moderate", weight: 2 },
      { value: "mindful", labelKey: "questionnaire.questions.eatingHabits.options.mindful", weight: 1 },
    ],
  },
  {
    id: "food_intolerances",
    type: "multiple",
    questionKey: "questionnaire.questions.foodIntolerances.question",
    descriptionKey: "questionnaire.questions.foodIntolerances.description",
    options: [
      { value: "lactose", labelKey: "questionnaire.questions.foodIntolerances.options.lactose", weight: 2 },
      { value: "gluten", labelKey: "questionnaire.questions.foodIntolerances.options.gluten", weight: 3 },
      { value: "fructose", labelKey: "questionnaire.questions.foodIntolerances.options.fructose", weight: 2 },
      { value: "fodmaps", labelKey: "questionnaire.questions.foodIntolerances.options.fodmaps", weight: 3 },
      { value: "spicy", labelKey: "questionnaire.questions.foodIntolerances.options.spicy", weight: 1 },
      { value: "none", labelKey: "questionnaire.questions.foodIntolerances.options.none", weight: 0 },
    ],
  },
  {
    id: "stress_level",
    type: "scale",
    questionKey: "questionnaire.questions.stressLevel.question",
    descriptionKey: "questionnaire.questions.stressLevel.description",
    options: [
      { value: "1", labelKey: "questionnaire.questions.stressLevel.options.1", weight: 0 },
      { value: "2", labelKey: "questionnaire.questions.stressLevel.options.2", weight: 1 },
      { value: "3", labelKey: "questionnaire.questions.stressLevel.options.3", weight: 2 },
      { value: "4", labelKey: "questionnaire.questions.stressLevel.options.4", weight: 3 },
      { value: "5", labelKey: "questionnaire.questions.stressLevel.options.5", weight: 4 },
    ],
  },
  {
    id: "lifestyle",
    type: "multiple",
    questionKey: "questionnaire.questions.lifestyle.question",
    descriptionKey: "questionnaire.questions.lifestyle.description",
    options: [
      { value: "exercise", labelKey: "questionnaire.questions.lifestyle.options.exercise", weight: -2 },
      { value: "water", labelKey: "questionnaire.questions.lifestyle.options.water", weight: -1 },
      { value: "sleep", labelKey: "questionnaire.questions.lifestyle.options.sleep", weight: -1 },
      { value: "processed", labelKey: "questionnaire.questions.lifestyle.options.processed", weight: 3 },
      { value: "irregular_meals", labelKey: "questionnaire.questions.lifestyle.options.irregularMeals", weight: 2 },
      { value: "caffeine", labelKey: "questionnaire.questions.lifestyle.options.caffeine", weight: 1 },
    ],
  },
  {
    id: "weight",
    type: "input",
    questionKey: "questionnaire.questions.weight.question",
    descriptionKey: "questionnaire.questions.weight.description",
    placeholderKey: "questionnaire.questions.weight.placeholder",
    inputType: "number",
    suffixKey: "questionnaire.units.kg",
  },
  {
    id: "height",
    type: "input",
    questionKey: "questionnaire.questions.height.question",
    descriptionKey: "questionnaire.questions.height.description",
    placeholderKey: "questionnaire.questions.height.placeholder",
    inputType: "number",
    suffixKey: "questionnaire.units.cm",
  },
  {
    id: "goals",
    type: "multiple",
    questionKey: "questionnaire.questions.goals.question",
    descriptionKey: "questionnaire.questions.goals.description",
    options: [
      { value: "reduce_bloating", labelKey: "questionnaire.questions.goals.options.reduceBloating", weight: 0 },
      { value: "better_digestion", labelKey: "questionnaire.questions.goals.options.betterDigestion", weight: 0 },
      { value: "more_energy", labelKey: "questionnaire.questions.goals.options.moreEnergy", weight: 0 },
      { value: "weight_balance", labelKey: "questionnaire.questions.goals.options.weightBalance", weight: 0 },
      { value: "gut_health", labelKey: "questionnaire.questions.goals.options.gutHealth", weight: 0 },
      { value: "stress_eating", labelKey: "questionnaire.questions.goals.options.stressEating", weight: 0 },
    ],
  },
];
interface DigestiveQuestionnaireProps {
  onComplete: (results: QuestionnaireResults) => void;
  onClose: () => void;
}

const buildOption = (
  title: string,
  items: Array<[string, string]>,
  tip?: string,
  benefit?: string,
): DietOption => ({
  title,
  items: items.map(([quantity, ingredient]): DietOptionItem => ({ quantity, ingredient })),
  tip,
  benefit,
});

const unique = <T,>(items: T[]) => Array.from(new Set(items));

const generateDietPlan = (
  profile: QuestionnaireResults["profile"],
  recommendations: QuestionnaireRecommendations,
  answers: Record<string, string[]>,
  goals: string[],
): DietPlan => {
  const basePlans: Record<QuestionnaireResults["profile"], () => DietPlan> = {
    sensitive: () => ({
      focus: "Plano suave para reduzir inflamacoes e aliviar desconfortos.",
      meals: [
        {
          id: "breakfast",
          name: "Cafe da manha",
          guidance: "Prefira preparos mornos e ricos em fibras solaveis para acalmar o intestino logo cedo.",
          options: [
            buildOption(
              "Mingau calmante",
              [
                ["1/2 xicara", "de aveia cozida em leite vegetal morno"],
                ["1 colher de cha", "de sementes de chia hidratadas"],
                ["1 unidade", "de banana verde amassada com canela"],
              ],
              "Respire fundo antes de comer e mastigue lentamente.",
              "Fibras solaveis que nutrem a flora intestinal",
            ),
            buildOption(
              "Creme de maca morna",
              [
                ["1 unidade", "de maca cozida com 1 colher de sopa de farelo de aveia"],
                ["1 colher de sopa", "de mix de sementes (chia e linhaca) hidratado"],
                ["200 ml", "de cha morno de camomila"],
              ],
              "Mantenha a bebida morna para facilitar a digestao.",
            ),
            buildOption(
              "Tapioca suave",
              [
                ["2 colheres de sopa", "de goma de tapioca hidratada"],
                ["2 colheres de sopa", "de pasta de grao-de-bico cremoso"],
                ["1 colher de sopa", "de abacate amassado com gotas de limao"],
              ],
              "Evite recheios frios ou muito acidos logo pela manha.",
            ),
          ],
        },
        {
          id: "lunch",
          name: "Almoco",
          guidance: "Combine carboidratos leves com gorduras boas e ervas anti-inflamatorias.",
          options: [
            buildOption(
              "Bowl morno",
              [
                ["3/4 de xicara", "de quinoa cozida"],
                ["1 xicara", "de abobrinha e cenoura no vapor"],
                ["1 colher de sopa", "de azeite extravirgem com ervas frescas"],
              ],
              "Faca uma pausa de 5 minutos apos comer para apoio digestivo.",
            ),
            buildOption(
              "Sopa reconfortante",
              [
                ["2 conchas", "de sopa cremosa de abobora com gengibre"],
                ["1/2 xicara", "de pure de batata-doce com azeite"],
                ["1 prato de sobremesa", "de folhas verdes suaves temperadas"],
              ],
              "Evite bebidas geladas durante a refeicao.",
            ),
            buildOption(
              "Arroz integral leve",
              [
                ["3/4 de xicara", "de arroz integral cozido"],
                ["1/2 xicara", "de lentilhas bem cozidas"],
                ["1 xicara", "de legumes assados com ervas"],
              ],
              "Inclua folhas frescas para aumentar os fitonutrientes.",
            ),
          ],
        },
        {
          id: "snack",
          name: "Lanche",
          guidance: "Escolha opcoes com fibras solaveis e baixa carga fermentativa.",
          options: [
            buildOption(
              "Cha digestivo",
              [
                ["200 ml", "de cha de erva-cidreira morno"],
                ["2 unidades", "de bolacha de arroz com pasta de abacate"],
              ],
            ),
            buildOption(
              "Pera cozida",
              [
                ["1 unidade", "de pera cozida com canela"],
                ["1 colher de sopa", "de chia hidratada"],
              ],
            ),
            buildOption(
              "Iogurte vegetal",
              [
                ["1 pote (170 g)", "de iogurte vegetal sem acucar"],
                ["1 colher de sopa", "de granola caseira sem gluten"],
              ],
              "Sirva em temperatura ambiente para evitar desconfortos.",
            ),
          ],
        },
        {
          id: "dinner",
          name: "Jantar",
          guidance: "Prefira refeicoes leves e quentes para favorecer o descanso.",
          options: [
            buildOption(
              "Peixe ao vapor",
              [
                ["120 g", "de peixe branco assado com ervas suaves"],
                ["1 xicara", "de legumes cozidos"],
                ["1 colher de sopa", "de azeite extravirgem"],
              ],
              "Finalize com infusao morna 2 horas antes de dormir.",
            ),
            buildOption(
              "Creme de couve-flor",
              [
                ["2 conchas", "de creme de couve-flor com azeite"],
                ["1/2 xicara", "de quinoa cozida"],
              ],
            ),
            buildOption(
              "Omelete leve",
              [
                ["2 unidades", "de ovos caipiras"],
                ["1 xicara", "de espinafre refogado em azeite"],
                ["1/2 unidade", "de batata-doce assada"],
              ],
              "Evite comer ate duas horas antes de deitar.",
            ),
          ],
        },
      ],
      notes: [
        "Priorize refeicoes mornas e facilmente digeriveis ao longo do dia.",
        "Hidrate-se com agua morna ou chas suaves entre as refeicoes.",
      ],
    }),
    moderate: () => ({
      focus: "Plano equilibrado para organizar a rotina digestiva e apoiar a microbiota.",
      meals: [
        {
          id: "breakfast",
          name: "Cafe da manha",
          guidance: "Equilibre fibras, gorduras boas e proteina para energia constante.",
          options: [
            buildOption(
              "Overnight oats",
              [
                ["1/2 xicara", "de aveia em flocos hidratada em leite vegetal"],
                ["1 colher de sopa", "de sementes de chia"],
                ["1/2 unidade", "de maca em cubos"],
              ],
            ),
            buildOption(
              "Smoothie verde",
              [
                ["1 copo (250 ml)", "de smoothie de couve, maca e gengibre"],
                ["1 fatia", "de pao integral com pasta de abacate"],
              ],
              "Adicione gelo apenas se nao causar desconforto.",
            ),
            buildOption(
              "Panqueca de banana",
              [
                ["1 unidade", "de panqueca feita com 1 banana + 2 ovos"],
                ["1 colher de sopa", "de pasta de amendoim 100%"],
              ],
            ),
          ],
        },
        {
          id: "lunch",
          name: "Almoco",
          guidance: "Monte pratos coloridos com vegetais, graos integrais e proteina magra.",
          options: [
            buildOption(
              "Bowl integral",
              [
                ["1 xicara", "de arroz integral cozido"],
                ["120 g", "de salmao grelhado"],
                ["1 xicara", "de folhas verdes com azeite"],
              ],
            ),
            buildOption(
              "Quinoa e grao-de-bico",
              [
                ["3/4 de xicara", "de quinoa cozida"],
                ["1/2 xicara", "de grao-de-bico assado"],
                ["1 xicara", "de legumes coloridos"],
              ],
            ),
            buildOption(
              "Tabule morno",
              [
                ["1 xicara", "de tabule de quinoa com ervas frescas"],
                ["120 g", "de frango grelhado com limao"],
              ],
            ),
          ],
        },
        {
          id: "snack",
          name: "Lanche",
          guidance: "Misture fibras com proteina para sustentar a saciedade.",
          options: [
            buildOption(
              "Mix de castanhas",
              [
                ["2 colheres de sopa", "de castanhas e frutas secas sem acucar"],
                ["1 unidade", "de fruta da epoca"],
              ],
            ),
            buildOption(
              "Hummus com legumes",
              [
                ["3 colheres de sopa", "de hummus"],
                ["1 xicara", "de palitos de cenoura e pepino"],
              ],
            ),
            buildOption(
              "Iogurte proteico",
              [
                ["1 pote (170 g)", "de iogurte vegetal"],
                ["1 colher de sopa", "de granola sem acucar"],
              ],
            ),
          ],
        },
        {
          id: "dinner",
          name: "Jantar",
          guidance: "Refeicoes leves ajudam na recuperacao noturna.",
          options: [
            buildOption(
              "Omelete de folhas",
              [
                ["2 ovos", "batidos com espinafre"],
                ["1 xicara", "de salada verde com limao"],
              ],
            ),
            buildOption(
              "Sopa mediterranea",
              [
                ["2 conchas", "de sopa de lentilhas"],
                ["1 fatia pequena", "de pao integral tostado"],
              ],
            ),
            buildOption(
              "Abobrinha recheada",
              [
                ["1 unidade", "de abobrinha recheada com legumes"],
                ["1/2 xicara", "de pure de batata-doce"],
              ],
            ),
          ],
        },
      ],
      notes: [
        "Estabeleca horarios regulares para refeicoes principais.",
        "Combine fibras, gorduras boas e proteinas magras em cada prato.",
      ],
    }),
    balanced: () => ({
      focus: "Plano variado para manter estabilidade e energia durante a semana.",
      meals: [
        {
          id: "breakfast",
          name: "Cafe da manha",
          guidance: "Varie as fontes de fibras e antioxidantes ao acordar.",
          options: [
            buildOption(
              "Iogurte com granola",
              [
                ["1 pote (170 g)", "de iogurte vegetal"],
                ["1/3 de xicara", "de granola sem acucar"],
                ["1/2 xicara", "de frutas vermelhas"],
              ],
            ),
            buildOption(
              "Pao de fermentacao natural",
              [
                ["1 fatia", "de pao integral"],
                ["2 colheres de sopa", "de pasta de avocado"],
                ["2 unidades", "de ovos mexidos macios"],
              ],
            ),
            buildOption(
              "Tapioca com ovos",
              [
                ["2 colheres de sopa", "de goma de tapioca"],
                ["2 ovos", "mexidos com espinafre"],
                ["200 ml", "de suco verde com limao"],
              ],
            ),
          ],
        },
        {
          id: "lunch",
          name: "Almoco",
          guidance: "Mantenha prato colorido com graos sem gluten e proteinas leves.",
          options: [
            buildOption(
              "Bowl com tofu",
              [
                ["1 xicara", "de arroz integral"],
                ["120 g", "de tofu crocante"],
                ["1 xicara", "de legumes grelhados"],
              ],
            ),
            buildOption(
              "Massa de grao-de-bico",
              [
                ["1 prato fundo", "de massa de grao-de-bico com molho de tomate fresco"],
                ["1 prato de sobremesa", "de salada verde com sementes"],
              ],
            ),
            buildOption(
              "Wrap integral",
              [
                ["1 unidade", "de wrap integral"],
                ["1/2 xicara", "de frango desfiado"],
                ["1 xicara", "de legumes crocantes"],
              ],
            ),
          ],
        },
        {
          id: "snack",
          name: "Lanche",
          guidance: "Aposte em combinacoes praticas para manter saciedade.",
          options: [
            buildOption(
              "Smoothie vermelho",
              [
                ["1 copo (250 ml)", "de smoothie de frutas vermelhas"],
                ["1 colher de sopa", "de sementes de linhacaca"],
              ],
            ),
            buildOption(
              "Mix de frutas",
              [
                ["1 xicara", "de frutas frescas"],
                ["1 colher de sopa", "de castanhas picadas"],
              ],
            ),
            buildOption(
              "Barra caseira",
              [
                ["1 unidade", "de barra de sementes e cacau"],
                ["200 ml", "de cha verde"],
              ],
            ),
          ],
        },
        {
          id: "dinner",
          name: "Jantar",
          guidance: "Refeicoes completas e leves ajudam na recuperacao noturna.",
          options: [
            buildOption(
              "Peixe ao forno",
              [
                ["150 g", "de peixe ao forno com ervas"],
                ["1 xicara", "de legumes grelhados"],
                ["1 colher de sopa", "de azeite de ervas"],
              ],
            ),
            buildOption(
              "Risoto de quinoa",
              [
                ["1 prato raso", "de risoto de quinoa com cogumelos"],
                ["1 prato de sobremesa", "de folhas verdes"],
              ],
            ),
            buildOption(
              "Sopa leve",
              [
                ["2 conchas", "de sopa de legumes e feijao branco"],
                ["1 tigela pequena", "de salada de frutas citricas"],
              ],
            ),
          ],
        },
      ],
      notes: [
        "Mantenha variedade de cores e texturas ao longo da semana.",
        "Ajuste porcoes conforme o nivel de atividade fisica.",
      ],
    }),
  };

  const plan = basePlans[profile]();

  plan.notes.push(recommendations.priority);

  if (answers.food_intolerances?.includes("lactose")) {
    plan.notes.push("Substitua laticinios por versoes vegetais sem lactose.");
  }

  if (answers.food_intolerances?.includes("gluten")) {
    plan.notes.push("Prefira graos sem gluten como quinoa, arroz integral e tapioca.");
  }

  if (answers.food_intolerances?.includes("fodmaps")) {
    plan.notes.push("Reduza alho, cebola e leguminosas mal cozidas para controlar fodmaps.");
  }

  if (goals.includes("weight_balance")) {
    plan.notes.push("Monte o prato com metade vegetais, um quarto proteinas e um quarto carboidratos complexos.");
  }

  if (goals.includes("stress_eating")) {
    plan.notes.push("Use respiracao consciente por dois minutos antes de comer fora de hora.");
  }

  if (goals.includes("more_energy")) {
    plan.notes.push("Inclua fonte de proteina magra em cada refeicao principal.");
  }

  plan.notes = unique(plan.notes.filter(Boolean));

  return plan;
};

export const DigestiveQuestionnaire: React.FC<DigestiveQuestionnaireProps> = ({
  onComplete,
  onClose,
}) => {
  const { t } = useTranslation();

  const questions = useMemo<Question[]>(() =>
    questionTemplates.map((template) => ({
      id: template.id,
      type: template.type,
      question: t(template.questionKey),
      description: template.descriptionKey ? t(template.descriptionKey) : undefined,
      options: template.options?.map((option) => ({
        value: option.value,
        label: t(option.labelKey),
        weight: option.weight,
      })),
      placeholder: template.placeholderKey ? t(template.placeholderKey) : undefined,
      inputType: template.inputType,
      suffix: template.suffixKey ? t(template.suffixKey) : undefined,
    })),
  [t],
  );
  const [currentStep, setCurrentStep] = useState(0);

  const [answers, setAnswers] = useState<Record<string, string[]>>({});

  const currentQuestion = questions[currentStep];
  const progress = ((currentStep + 1) / questions.length) * 100;

  const handleAnswer = (questionId: string, value: string, isMultiple: boolean = false) => {
    setAnswers((prev) => {
      if (isMultiple) {
        const currentAnswers = prev[questionId] || [];
        const hasValue = currentAnswers.includes(value);

        if (hasValue) {
          return {
            ...prev,
            [questionId]: currentAnswers.filter((v) => v !== value),
          };
        }

        return {
          ...prev,
          [questionId]: [...currentAnswers, value],
        };
      }

      return {
        ...prev,
        [questionId]: [value],
      };
    });
  };

  const generateRecommendations = (
    profile: QuestionnaireResults["profile"],
    answerMap: Record<string, string[]>,
    goals: string[],
  ): QuestionnaireRecommendations => {
    const baseRecommendations: Record<QuestionnaireResults["profile"], QuestionnaireRecommendations> = {
      sensitive: {
        foods: ["Gengibre", "Curcuma", "Cha de camomila", "Banana verde", "Aveia", "Azeite extravirgem"],
        avoid: ["Alimentos processados", "Frituras", "Acucar refinado", "Refrigerantes"],
        habits: ["Mastigue devagar (20-30 vezes)", "Beba agua entre refeicoes", "Respiracao antes de comer"],
        priority: "Reduzir inflamacao e acalmar o sistema digestivo",
      },
      moderate: {
        foods: ["Chia", "Linhaca", "Maca", "Iogurte vegetal", "Vegetais folhosos", "Quinoa"],
        avoid: ["Excesso de lactose", "Gluten em excesso", "Alimentos muito condimentados"],
        habits: ["Horarios regulares", "Movimento apos refeicoes", "Hidratacao adequada"],
        priority: "Fortalecer a flora intestinal e criar rotina saudavel",
      },
      balanced: {
        foods: ["Variedade de vegetais", "Frutas da epoca", "Cereais integrais", "Leguminosas"],
        avoid: ["Excessos alimentares", "Comer muito rapido"],
        habits: ["Manter consistencia", "Escutar sinais do corpo", "Atividade fisica regular"],
        priority: "Manter o equilibrio e prevenir problemas futuros",
      },
    };

    const template = baseRecommendations[profile];
    const recommendations: QuestionnaireRecommendations = {
      foods: [...template.foods],
      avoid: [...template.avoid],
      habits: [...template.habits],
      priority: template.priority,
    };

    const appendUnique = (target: string[], values: string[]) => {
      values.forEach((value) => {
        if (!target.includes(value)) {
          target.push(value);
        }
      });
    };

    if (answerMap.food_intolerances?.includes("lactose")) {
      appendUnique(recommendations.avoid, ["Leite e derivados"]);
      appendUnique(recommendations.foods, ["Leites vegetais"]);
    }

    if (answerMap.food_intolerances?.includes("gluten")) {
      appendUnique(recommendations.avoid, ["Trigo, centeio, cevada"]);
      appendUnique(recommendations.foods, ["Arroz integral", "Tapioca"]);
    }

    if (goals.includes("reduce_bloating")) {
      appendUnique(recommendations.habits, ["Pausa para respiracao profunda antes das refeicoes"]);
    }

    if (goals.includes("more_energy")) {
      appendUnique(recommendations.foods, ["Smoothie verde com sementes de chia"]);
    }

    if (goals.includes("gut_health")) {
      appendUnique(recommendations.habits, ["Registrar sintomas para observar evolucao semanal"]);
    }

    return recommendations;
  };

  const calculateResults = (): QuestionnaireResults => {
    let totalScore = 0;
    const symptoms: string[] = [];
    const intolerances: string[] = [];
    const lifestyle: string[] = [];
    const selectedGoals = answers.goals || [];

    Object.entries(answers).forEach(([questionId, answerValues]) => {
      const question = questions.find((q) => q.id === questionId);
      if (!question) return;

      const questionOptions = question.options ?? [];

      answerValues.forEach((value) => {
        const option = questionOptions.find((opt) => opt.value === value);
        if (!option) return;

        totalScore += option.weight;

        if (questionId === "symptoms" && value !== "none") {
          symptoms.push(option.label);
        }
        if (questionId === "food_intolerances" && value !== "none") {
          intolerances.push(option.label);
        }
        if (questionId === "lifestyle") {
          lifestyle.push(option.label);
        }
      });
    });

    const weightValue = answers.weight?.[0];
    const heightValue = answers.height?.[0];
    const weightKg = weightValue ? parseFloat(weightValue.replace(',', '.')) : undefined;
    const heightCm = heightValue ? parseFloat(heightValue.replace(',', '.')) : undefined;
    let bmi: number | undefined;

    if (weightKg && heightCm && weightKg > 0 && heightCm > 0) {
      const heightM = heightCm / 100;
      if (heightM > 0) {
        bmi = parseFloat((weightKg / (heightM * heightM)).toFixed(1));
      }
    }

    let profile: QuestionnaireResults["profile"];
    if (totalScore >= 10) {
      profile = "sensitive";
    } else if (totalScore >= 5) {
      profile = "moderate";
    } else {
      profile = "balanced";
    }

    const recommendations = generateRecommendations(profile, answers, selectedGoals);
    const dietPlan = generateDietPlan(profile, recommendations, answers, selectedGoals);

    return {
      profile,
      symptoms,
      intolerances,
      lifestyle,
      recommendations,
      dietPlan,
      weightKg: Number.isFinite(weightKg) ? weightKg : undefined,
      heightCm: Number.isFinite(heightCm) ? heightCm : undefined,
      bmi,
    };
  };

  const nextStep = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      const results = calculateResults();
      onComplete(results);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const canProceed = () => {
    const currentAnswers = answers[currentQuestion.id] || [];

    if (currentQuestion.type === "input") {
      const value = currentAnswers[0] ?? "";
      return value.toString().trim().length > 0;
    }

    return currentAnswers.length > 0;
  };

  const currentAnswers = answers[currentQuestion.id] || [];
  const currentOptions = currentQuestion.options ?? [];
  const inputValue = currentQuestion.type === "input" ? (currentAnswers[0] ?? "") : currentAnswers[0] || "";


  return (
    <div className="fixed inset-0 bg-background/95 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <WellnessCard
        title={t("questionnaire.title")}
        description={t("questionnaire.progress.label", { current: currentStep + 1, total: questions.length })}
        className="w-full max-w-md max-h-[90vh] overflow-y-auto"
        icon={<Target className="w-5 h-5" />}
      >
        <div className="space-y-6">
          <div className="space-y-2">
            <Progress value={progress} className="w-full" />
            <div className="text-sm text-muted-foreground text-center">
              {t("questionnaire.progress.percent", { percent: Math.round(progress) })}
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-lg mb-2">{currentQuestion.question}</h3>
              {currentQuestion.description && (
                <p className="text-sm text-muted-foreground mb-4">{currentQuestion.description}</p>
              )}
            </div>

            {currentQuestion.type === "single" ? (
            <RadioGroup
              value={currentAnswers[0] || ""}
              onValueChange={(value) => handleAnswer(currentQuestion.id, value)}
              className="space-y-3"
            >
              {currentOptions.map((option) => (
                <div
                  key={option.value}
                  className="flex items-center space-x-3 p-3 rounded-lg border hover:bg-muted/30 transition-wellness"
                >
                  <RadioGroupItem value={option.value} id={option.value} />
                  <Label htmlFor={option.value} className="flex-1 cursor-pointer text-sm">
                    {option.label}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          ) : currentQuestion.type === "input" ? (
            <div className="space-y-2">
              <Input
                type={currentQuestion.inputType === "number" ? "number" : "text"}
                inputMode={currentQuestion.inputType === "number" ? "decimal" : undefined}
                placeholder={currentQuestion.placeholder}
                value={inputValue}
                min={currentQuestion.inputType === "number" ? "0" : undefined}
                onChange={(event) => handleAnswer(currentQuestion.id, event.target.value)}
              />
              <div className="text-xs text-muted-foreground flex items-center justify-between">
                <span>{t("questionnaire.input.onlyNumbers")}</span>
                {currentQuestion.suffix && (
                  <span>{t("questionnaire.input.unit", { unit: currentQuestion.suffix })}</span>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {currentOptions.map((option) => (
                <div
                  key={option.value}
                  className="flex items-center space-x-3 p-3 rounded-lg border hover:bg-muted/30 transition-wellness"
                >
                  <Checkbox
                    id={option.value}
                    checked={currentAnswers.includes(option.value)}
                    onCheckedChange={() => handleAnswer(currentQuestion.id, option.value, true)}
                  />
                  <Label htmlFor={option.value} className="flex-1 cursor-pointer text-sm">
                    {option.label}
                  </Label>
                </div>
              ))}
            </div>
          )}          </div>

          <div className="flex gap-3 pt-4">
            {currentStep > 0 && (
              <Button variant="outline" onClick={prevStep} className="flex-1">
                <ArrowLeft className="w-4 h-4 mr-2" />
                {t("questionnaire.buttons.previous")}
              </Button>
            )}

            <Button onClick={onClose} variant="ghost" className="px-4">
              {t("common.cancel")}
            </Button>

            <Button onClick={nextStep} disabled={!canProceed()} className="flex-1">
              {currentStep === questions.length - 1 ? (
                <>
                  <Sparkles className="w-4 h-4 mr-2" />
                  {t("questionnaire.buttons.finish")}
                </>
              ) : (
                <>
                  {t("questionnaire.buttons.next")}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </>
              )}
            </Button>
          </div>
        </div>
      </WellnessCard>
    </div>
  );
};






