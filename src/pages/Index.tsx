import React, { useState, useEffect } from "react";
import { BottomNavigation } from "@/components/ui/navigation";
import HomeScreen from "@/components/screens/HomeScreen";
import DietScreen from "@/components/screens/DietScreen";
import RoutineScreen from "@/components/screens/RoutineScreen";
import RecipesScreen from "@/components/screens/RecipesScreen";
import ChallengeScreen from "@/components/screens/ChallengeScreen";
import ProfileScreen from "@/components/screens/ProfileScreen";
import { DigestiveQuestionnaire } from "@/components/questionnaire/DigestiveQuestionnaire";
import { ResultsDisplay } from "@/components/questionnaire/ResultsDisplay";
import { QuestionnaireResults } from "@/types/questionnaire";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { LanguageProvider, useTranslation } from "@/context/LanguageContext";
import LoginScreen from "@/components/screens/LoginScreen";
import { User } from "lucide-react";

const AppShell = () => {
  const [activeTab, setActiveTab] = useState("home");
  const [questionnaireResults, setQuestionnaireResults] = useState<QuestionnaireResults | null>(null);
  const [showQuestionnaire, setShowQuestionnaire] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const { user, loading } = useAuth();

  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;

    const forceLightMode = () => {
      if (root.classList.contains('dark')) {
        root.classList.remove('dark');
      }
      if (body.classList.contains('dark')) {
        body.classList.remove('dark');
      }
    };

    forceLightMode();
    root.setAttribute('data-theme', 'light');

    const observer = new MutationObserver(() => {
      forceLightMode();
    });

    observer.observe(root, { attributes: true, attributeFilter: ['class', 'data-theme'] });
    observer.observe(body, { attributes: true, attributeFilter: ['class'] });

    return () => observer.disconnect();
  }, []);

  const openQuestionnaire = () => {
    setShowQuestionnaire(true);
    setShowResults(false);
  };

  const handleQuestionnaireComplete = (results: QuestionnaireResults) => {
    setQuestionnaireResults(results);
    try {
      localStorage.setItem('questionnaire.results', JSON.stringify(results));
    } catch {}
    setShowQuestionnaire(false);
    setShowResults(true);
  };

  const handleViewResults = () => {
    if (questionnaireResults) {
      setShowResults(true);
    } else {
      setShowQuestionnaire(true);
    }
  };

  const handleStartJourney = () => {
    setShowResults(false);
    setActiveTab("diet");
  };

  const renderScreen = () => {
    switch (activeTab) {
      case "home":
        return (
          <HomeScreen
            questionnaireResults={questionnaireResults}
            onStartQuestionnaire={openQuestionnaire}
            onViewResults={handleViewResults}
            onGoToDiet={() => setActiveTab("diet")}
            onGoToRoutine={() => setActiveTab("routine")}
          />
        );
      case "diet":
        return (
          <DietScreen
            results={questionnaireResults}
            onStartQuestionnaire={openQuestionnaire}
            onViewResults={handleViewResults}
          />
        );
      case "routine":
        return <RoutineScreen />;
      case "recipes":
        return <RecipesScreen />;
      case "challenge":
        return <ChallengeScreen />;
      case "profile":
        return <ProfileScreen />;
      default:
        return (
          <HomeScreen
            questionnaireResults={questionnaireResults}
            onStartQuestionnaire={openQuestionnaire}
            onViewResults={handleViewResults}
            onGoToDiet={() => setActiveTab("diet")}
            onGoToRoutine={() => setActiveTab("routine")}
          />
        );
    }
  };

  const shouldShowResults = showResults && !!questionnaireResults;

  // Load saved results on first mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem('questionnaire.results');
      if (raw) {
        const saved: QuestionnaireResults = JSON.parse(raw);
        setQuestionnaireResults(saved);
      }
    } catch {}
  }, []);

  const { t } = useTranslation();

  if (loading) {
    return <div className="min-h-screen bg-gradient-soft flex items-center justify-center">{t("app.loading")}</div>;
  }

  if (!user) {
    return <LoginScreen />;
  }

  return (
    <div
      className="min-h-screen bg-gradient-soft text-gray-900"
      style={
        {
          // Ensure readable text on light backgrounds
          ["--foreground" as any]: "#0f172a", // slate-900
          ["--muted-foreground" as any]: "#475569", // slate-600
        } as React.CSSProperties
      }
    >
      {/* Perfil (top-right) */}
      <button
        aria-label="Abrir perfil"
        onClick={() => setActiveTab("profile")}
        className="fixed top-3 right-3 z-40 rounded-full bg-white/80 hover:bg-white p-1 shadow-md border border-white/60"
      >
        {user.photoDataUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={user.photoDataUrl} alt="perfil" className="h-8 w-8 rounded-full object-cover" />
        ) : (
          <User className="h-6 w-6 text-foreground" />
        )}
      </button>
      {renderScreen()}
      <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />

      {showQuestionnaire && (
        <DigestiveQuestionnaire
          onComplete={handleQuestionnaireComplete}
          onClose={() => setShowQuestionnaire(false)}
        />
      )}

      {shouldShowResults && questionnaireResults && (
        <ResultsDisplay
          results={questionnaireResults}
          onClose={() => setShowResults(false)}
          onStartJourney={handleStartJourney}
        />
      )}
    </div>
  );
};

const Index = () => (
  <AuthProvider>
    <LanguageProvider>
      <AppShell />
    </LanguageProvider>
  </AuthProvider>
);

export default Index;

