import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import PerformanceBadge from "./PerformanceBadge";

type PerformanceLevel = "good" | "average" | "poor";

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  performance?: PerformanceLevel;
  trend?: string;
  className?: string;
}

const MetricCard = ({ 
  title, 
  value, 
  subtitle, 
  icon: Icon, 
  performance,
  trend,
  className 
}: MetricCardProps) => {
  return (
    <div className={cn("metric-card card-hover animate-scale-in", className)}>
      <div className="flex items-start justify-between mb-4">
        <div className="p-3 rounded-lg bg-primary/10">
          <Icon className="h-6 w-6 text-primary" />
        </div>
        {performance && (
          <PerformanceBadge level={performance}>
            {performance.charAt(0).toUpperCase() + performance.slice(1)}
          </PerformanceBadge>
        )}
      </div>
      
      <h3 className="text-sm font-medium text-muted-foreground mb-2">
        {title}
      </h3>
      
      <p className="text-3xl font-bold text-foreground mb-1">
        {value}
      </p>
      
      {subtitle && (
        <p className="text-sm text-muted-foreground">
          {subtitle}
        </p>
      )}
      
      {trend && (
        <p className="text-xs font-medium text-success mt-2">
          {trend}
        </p>
      )}
    </div>
  );
};

export default MetricCard;
