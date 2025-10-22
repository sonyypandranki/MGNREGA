// Accessible Metric Card designed for low-literacy users
import { LucideIcon, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import PerformanceBadge from "./PerformanceBadge";

type PerformanceLevel = "good" | "average" | "poor";

interface AccessibleMetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  performance?: PerformanceLevel;
  trend?: string;
  trendValue?: number;
  className?: string;
  // Accessibility props
  description?: string; // Simple explanation of what this means
  visualIndicator?: "up" | "down" | "same";
  colorScheme?: "green" | "yellow" | "red" | "blue";
}

const AccessibleMetricCard = ({ 
  title, 
  value, 
  subtitle, 
  icon: Icon, 
  performance,
  trend,
  trendValue = 0,
  className,
  description,
  visualIndicator = "same",
  colorScheme = "blue"
}: AccessibleMetricCardProps) => {
  
  // Color schemes for better visual understanding
  const colorSchemes = {
    green: {
      bg: "bg-green-50 dark:bg-green-950/20",
      icon: "text-green-600 dark:text-green-400",
      border: "border-green-200 dark:border-green-800",
      text: "text-green-800 dark:text-green-200"
    },
    yellow: {
      bg: "bg-yellow-50 dark:bg-yellow-950/20",
      icon: "text-yellow-600 dark:text-yellow-400",
      border: "border-yellow-200 dark:border-yellow-800",
      text: "text-yellow-800 dark:text-yellow-200"
    },
    red: {
      bg: "bg-red-50 dark:bg-red-950/20",
      icon: "text-red-600 dark:text-red-400",
      border: "border-red-200 dark:border-red-800",
      text: "text-red-800 dark:text-red-200"
    },
    blue: {
      bg: "bg-blue-50 dark:bg-blue-950/20",
      icon: "text-blue-600 dark:text-blue-400",
      border: "border-blue-200 dark:border-blue-800",
      text: "text-blue-800 dark:text-blue-200"
    }
  };

  const colors = colorSchemes[colorScheme];

  // Determine visual indicator
  const getTrendIcon = () => {
    if (visualIndicator === "up") return <TrendingUp className="h-4 w-4 text-green-600" />;
    if (visualIndicator === "down") return <TrendingDown className="h-4 w-4 text-red-600" />;
    return <Minus className="h-4 w-4 text-gray-500" />;
  };

  // Format numbers in Indian style (lakhs, crores)
  const formatIndianNumber = (num: number): string => {
    if (num >= 10000000) { // 1 crore
      return `${(num / 10000000).toFixed(1)} Cr`;
    } else if (num >= 100000) { // 1 lakh
      return `${(num / 100000).toFixed(1)} L`;
    } else if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`;
    }
    return num.toString();
  };

  // Format currency in Indian style
  const formatIndianCurrency = (num: number): string => {
    if (num >= 10000000) { // 1 crore
      return `₹${(num / 10000000).toFixed(1)} Cr`;
    } else if (num >= 100000) { // 1 lakh
      return `₹${(num / 100000).toFixed(1)} L`;
    } else if (num >= 1000) {
      return `₹${(num / 1000).toFixed(1)}K`;
    }
    return `₹${num}`;
  };

  // Format value based on type
  const formatValue = (val: string | number): string => {
    if (typeof val === 'string') return val;
    
    // Check if it's a currency value (contains ₹ or is very large)
    if (val > 1000000) {
      return formatIndianCurrency(val);
    }
    return formatIndianNumber(val);
  };

  return (
    <div 
      className={cn(
        "metric-card card-hover animate-scale-in p-6 rounded-xl border-2 transition-all duration-200",
        colors.bg,
        colors.border,
        className
      )}
      role="region"
      aria-label={`${title} metric card`}
    >
      {/* Header with icon and performance indicator */}
      <div className="flex items-start justify-between mb-4">
        <div className={cn("p-3 rounded-lg", colors.bg)}>
          <Icon className={cn("h-8 w-8", colors.icon)} />
        </div>
        {performance && (
          <PerformanceBadge level={performance}>
            {performance === "good" ? "अच्छा" : performance === "average" ? "औसत" : "कम"}
          </PerformanceBadge>
        )}
      </div>
      
      {/* Main content */}
      <div className="space-y-3">
        {/* Title in Hindi and English */}
        <h3 className={cn("text-lg font-semibold", colors.text)}>
          {title}
        </h3>
        
        {/* Large, prominent value */}
        <div className="flex items-baseline gap-2">
          <p className={cn("text-4xl font-bold", colors.text)}>
            {formatValue(value)}
          </p>
          {getTrendIcon()}
        </div>
        
        {/* Subtitle */}
        {subtitle && (
          <p className={cn("text-sm font-medium", colors.text)}>
            {subtitle}
          </p>
        )}
        
        {/* Simple description for low-literacy users */}
        {description && (
          <p className="text-sm text-muted-foreground leading-relaxed">
            {description}
          </p>
        )}
        
        {/* Trend information */}
        {trend && (
          <div className="flex items-center gap-2 text-sm">
            <span className={cn(
              "font-medium",
              visualIndicator === "up" ? "text-green-600" : 
              visualIndicator === "down" ? "text-red-600" : "text-gray-500"
            )}>
              {trend}
            </span>
            {trendValue !== 0 && (
              <span className="text-muted-foreground">
                ({trendValue > 0 ? '+' : ''}{trendValue}%)
              </span>
            )}
          </div>
        )}
      </div>

      {/* Visual progress bar for percentages */}
      {typeof value === 'string' && value.includes('%') && (
        <div className="mt-4">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className={cn(
                "h-2 rounded-full transition-all duration-500",
                performance === "good" ? "bg-green-500" :
                performance === "average" ? "bg-yellow-500" : "bg-red-500"
              )}
              style={{ 
                width: `${parseInt(value.replace('%', ''))}%` 
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default AccessibleMetricCard;
