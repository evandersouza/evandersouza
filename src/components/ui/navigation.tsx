import React from 'react';
import { Home, Utensils, Heart, BookOpen, Target } from 'lucide-react';
import { Button } from './button';
import { cn } from '@/lib/utils';
import { useTranslation } from '@/context/LanguageContext';

interface NavigationItem {
  id: string;
  labelKey: string;
  icon: React.ComponentType<{ className?: string }>;
  emoji: string;
}

const navigationItems: NavigationItem[] = [
  { id: 'home', labelKey: 'navigation.home', icon: Home, emoji: 'HOME' },
  { id: 'diet', labelKey: 'navigation.diet', icon: Utensils, emoji: 'DIETA' },
  { id: 'routine', labelKey: 'navigation.routine', icon: Heart, emoji: 'ROTINA' },
  { id: 'recipes', labelKey: 'navigation.recipes', icon: BookOpen, emoji: 'RECEITAS' },
  { id: 'challenge', labelKey: 'navigation.challenge', icon: Target, emoji: 'DESAFIO' },
];

interface BottomNavigationProps {
  activeTab: string;
  onTabChange: (tabId: string) => void;
}

export const BottomNavigation: React.FC<BottomNavigationProps> = ({
  activeTab,
  onTabChange,
}) => {
  const { t } = useTranslation();

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur-sm border-t border-border z-50">
      <div className="flex items-center justify-around px-2 py-2 max-w-md mx-auto">
        {navigationItems.map((item) => {
          const isActive = activeTab === item.id;
          const Icon = item.icon;
          
          return (
            <Button
              key={item.id}
              variant="ghost"
              size="sm"
              onClick={() => onTabChange(item.id)}
              className={cn(
                "flex flex-col items-center gap-1 px-2 py-3 h-auto min-h-[60px] transition-wellness",
                isActive 
                  ? "text-primary bg-primary/10" 
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              )}
            >
              <div className={cn(
                "relative transition-all duration-300",
                isActive ? "animate-wellness-pulse" : ""
              )}>
                <Icon className={cn(
                  "h-5 w-5 transition-all",
                  isActive ? "scale-110" : ""
                )} />
                {isActive && (
                  <div className="absolute -inset-1 bg-primary/20 rounded-full animate-ping" />
                )}
              </div>
              <span className={cn(
                "text-xs font-medium transition-all",
                isActive ? "text-primary font-semibold" : ""
              )}>
                {t(item.labelKey)}
              </span>
            </Button>
          );
        })}
      </div>
    </div>
  );
};





