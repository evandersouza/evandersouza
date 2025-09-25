import * as React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./card";
import { cn } from "@/lib/utils";

interface WellnessCardProps {
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "success" | "warning" | "glow";
  icon?: React.ReactNode;
  hover?: boolean;
  onClick?: () => void;
  titleClassName?: string;
  descriptionClassName?: string;
}

export const WellnessCard: React.FC<WellnessCardProps> = ({
  title,
  description,
  children,
  className,
  variant = "default",
  icon,
  hover = true,
  onClick,
  titleClassName,
  descriptionClassName,
}) => {
  const variantStyles = {
    default: "bg-gradient-card border-border/50",
    success: "bg-gradient-to-br from-success/10 to-primary/5 border-success/20",
    warning: "bg-gradient-to-br from-warning/10 to-warning/5 border-warning/20",
    glow: "bg-gradient-wellness shadow-glow border-primary/30",
  };

  return (
    <Card
      className={cn(
        "transition-wellness animate-slide-in",
        variantStyles[variant],
        hover && "hover:shadow-wellness hover:scale-[1.02]",
        onClick && "cursor-pointer",
        className
      )}
      onClick={onClick}
    >
      <CardHeader className="pb-3">
        <div className="flex items-center gap-3">
          {icon && (
            <div className={cn(
              "flex-shrink-0 p-2 rounded-lg",
              variant === "success" && "bg-success text-white",
              variant === "warning" && "bg-warning/10 text-warning",
              variant === "glow" && "bg-primary/10 text-primary",
              variant === "default" && "bg-muted text-muted-foreground"
            )}>
              {icon}
            </div>
          )}
          <div className="flex-1">
            <CardTitle className={cn("text-lg font-semibold", titleClassName)}>{title}</CardTitle>
            {description && (
              <CardDescription className={cn("text-sm mt-1", descriptionClassName ?? "text-muted-foreground")}>
                {description}
              </CardDescription>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        {children}
      </CardContent>
    </Card>
  );
};
