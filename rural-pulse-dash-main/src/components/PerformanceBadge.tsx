import { cn } from "@/lib/utils";

type PerformanceLevel = "good" | "average" | "poor";

interface PerformanceBadgeProps {
  level: PerformanceLevel;
  children: React.ReactNode;
  className?: string;
}

const PerformanceBadge = ({ level, children, className }: PerformanceBadgeProps) => {
  const badgeClasses = {
    good: "performance-good",
    average: "performance-average",
    poor: "performance-poor"
  };

  return (
    <span className={cn(
      "inline-flex items-center px-3 py-1.5 rounded-full text-sm font-semibold",
      badgeClasses[level],
      className
    )}>
      {children}
    </span>
  );
};

export default PerformanceBadge;
