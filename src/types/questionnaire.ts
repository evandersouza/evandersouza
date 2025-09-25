export type DigestiveProfile = "sensitive" | "moderate" | "balanced";

export interface DietOptionItem {
  quantity: string;
  ingredient: string;
}

export interface DietOption {
  title: string;
  items: DietOptionItem[];
  benefit?: string;
  tip?: string;
}

export type DietMealId = "breakfast" | "lunch" | "snack" | "dinner";

export interface DietMealPlan {
  id: DietMealId;
  name: string;
  guidance: string;
  options: DietOption[];
}

export interface DietPlan {
  focus: string;
  meals: DietMealPlan[];
  notes: string[];
}

export interface QuestionnaireRecommendations {
  foods: string[];
  avoid: string[];
  habits: string[];
  priority: string;
}

export interface QuestionnaireResults {
  profile: DigestiveProfile;
  symptoms: string[];
  intolerances: string[];
  lifestyle: string[];
  recommendations: QuestionnaireRecommendations;
  dietPlan: DietPlan;
  weightKg?: number;
  heightCm?: number;
  bmi?: number;
}
