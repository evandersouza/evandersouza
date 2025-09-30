const fs = require("fs");
const path = "src/components/screens/HomeScreen.tsx";
const original = fs.readFileSync(path, "utf8");
let text = original;

if (!text.includes('import { Badge } from "../ui/badge";')) {
  text = text.replace(
    'import { Button } from "../ui/button";\n',
    'import { Button } from "../ui/button";\nimport { Badge } from "../ui/badge";\n'
  );
}

if (!text.includes('  Flame,')) {
  text = text.replace(
    '  User as UserIcon,\n  Flower2,\n',
    '  User as UserIcon,\n  Flower2,\n  Flame,\n'
  );
}

if (!text.includes('import { useAuth } from "@/context/AuthContext";')) {
  text = text.replace(
    'import { QuestionnaireResults } from "@/types/questionnaire";\nimport { useTranslation } from "@/context/LanguageContext";\n',
    'import { QuestionnaireResults } from "@/types/questionnaire";\nimport { useTranslation } from "@/context/LanguageContext";\nimport { useAuth } from "@/context/AuthContext";\n'
  );
}

if (!text.includes('onGoToChallenge?: () => void;')) {
  text = text.replace(
    '  onGoToDiet: () => void;\n  onGoToRoutine?: () => void;\n}\n\nconst HomeScreen: React.FC<HomeScreenProps> = ({\n  questionnaireResults,\n  onStartQuestionnaire,\n  onViewResults,\n  onGoToDiet,\n  onGoToRoutine,\n}) => {\n  const { t } = useTranslation();\n',
    '  onGoToDiet: () => void;\n  onGoToRoutine?: () => void;\n  onGoToChallenge?: () => void;\n}\n\nconst HomeScreen: React.FC<HomeScreenProps> = ({\n  questionnaireResults,\n  onStartQuestionnaire,\n  onViewResults,\n  onGoToDiet,\n  onGoToRoutine,\n  onGoToChallenge,\n}) => {\n  const { t, language } = useTranslation();\n  const { user } = useAuth();\n'
  );
}

const insertBlock = `\n\n        {progress && (\n          <WellnessCard\n            title={t("progress.overview.title")}\n            description={t("progress.overview.subtitle")}\n            variant="default"\n            icon={<Flame className="w-5 h-5 text-primary" />}\n          >\n            <div className="space-y-4">\n              <div className="grid gap-3 sm:grid-cols-2">\n                <div className="rounded-xl bg-primary/10 p-4">\n                  <p className="text-xs font-semibold uppercase text-primary/70">\n                    {t("progress.overview.metric.streak")}\n                  </p>\n                  <p className="text-2xl font-bold text-primary">{progress.challengeStreak}</p>\n                  <p className="text-xs text-muted-foreground mt-1">\n                    {t("progress.overview.streakLabel", { count: progress.challengeStreak })}\n                  </p>\n                </div>\n                <div className="rounded-xl bg-muted/30 p-4">\n                  <p className="text-xs font-semibold uppercase text-muted-foreground">\n                    {t("progress.overview.metric.total")}\n                  </p>\n                  <p className="text-2xl font-bold text-foreground">{progress.challengeTotalCompleted}</p>\n                  <p className="text-xs text-muted-foreground mt-1">\n                    {t("progress.overview.totalLabel", { count: progress.challengeTotalCompleted })}\n                  </p>\n                </div>\n              </div>\n              <div className="rounded-lg border border-dashed border-muted p-4">\n                <p className="text-xs font-semibold uppercase text-muted-foreground tracking-wide">\n                  {t("progress.overview.lastCompletionLabel")}\n                </p>\n                <p className="text-sm text-foreground">\n                  {progress.lastChallengeCompletion\n                    ? t("progress.overview.lastCompletion", {\n                        date:\n                          updatedAtLabel ??\n                          new Intl.DateTimeFormat(language, { day: "2-digit", month: "short" }).format(\n                            new Date(`${progress.lastChallengeCompletion}T00:00:00Z`)\n                          ),\n                      })\n                    : t("progress.overview.lastCompletion.placeholder")}\n                </p>\n              </div>\n              <div className="space-y-2">\n                <p className="text-xs font-semibold uppercase text-muted-foreground tracking-wide">\n                  {t("progress.overview.milestones.title")}\n                </p>\n                <div className="flex flex-wrap gap-2">\n                  {milestoneItems.length > 0 ? (\n                    milestoneItems.map((item) => (\n                      <Badge key={item.key} variant="secondary" className="bg-primary/10 text-primary border-primary/20">\n                        {item.label}\n                      </Badge>\n                    ))\n                  ) : (\n                    <span className="text-xs text-muted-foreground">\n                      {t("progress.overview.milestones.empty")}\n                    </span>\n                  )}\n                </div>\n              </div>\n              {monthlySummary && (\n                <div className="rounded-lg bg-muted/30 p-4 space-y-2">\n                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">\n                    <p className="text-sm font-semibold text-foreground">\n                      {t("progress.monthly.subtitle", {\n                        month: monthLabel ?? monthlySummary.month,\n                        count: monthlySummary.completions,\n                      })}\n                    </p>\n                    {updatedAtLabel && (\n                      <span className="text-xs text-muted-foreground">\n                        {t("progress.monthly.updatedAt", { date: updatedAtLabel })}\n                      </span>\n                    )}\n                  </div>\n                  <p className="text-sm text-muted-foreground">{monthlyFocusMessage}</p>\n                  {monthlyMilestoneLabels.length > 0 && (\n                    <div className="flex flex-wrap gap-2">\n                      {monthlyMilestoneLabels.map((item) => (\n                        <Badge key={`monthly-${item.key}`} variant="outline">\n                          {item.label}\n                        </Badge>\n                      ))}\n                    </div>\n                  )}\n                </div>\n              )}\n              {onGoToChallenge && (\n                <Button size="sm" className="w-full" onClick={onGoToChallenge}>\n                  <Flame className="w-4 h-4 mr-2" />\n                  {t("progress.overview.cta.challenge")}\n                </Button>\n              )}\n            </div>\n          </WellnessCard>\n        )`; 

if (!text.includes('progress.overview.title')) {
  const target = '        )\r\n\r\n        {questionnaireResults';
  if (text.includes(target)) {
    text = text.replace(target, '        )' + insertBlock + '\r\n\r\n        {questionnaireResults');
  }
}

if (text !== original) {
  fs.writeFileSync(path, text);
}
