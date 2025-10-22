// Simple, accessible chart component for low-literacy users
import { useLanguage } from "@/contexts/LanguageContext";

interface ChartData {
  month: string;
  value: number;
  label: string;
}

interface SimpleChartProps {
  data: ChartData[];
  title: string;
  description?: string;
  color?: string;
  maxValue?: number;
  showValues?: boolean;
  className?: string;
}

const SimpleChart = ({ 
  data, 
  title, 
  description, 
  color = "#3b82f6", 
  maxValue,
  showValues = true,
  className = ""
}: SimpleChartProps) => {
  const { t } = useLanguage();
  
  // Calculate max value if not provided
  const chartMaxValue = maxValue || Math.max(...data.map(d => d.value));
  
  // Format numbers in Indian style
  const formatNumber = (num: number): string => {
    if (num >= 10000000) { // 1 crore
      return `${(num / 10000000).toFixed(1)} Cr`;
    } else if (num >= 100000) { // 1 lakh
      return `${(num / 100000).toFixed(1)} L`;
    } else if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`;
    }
    return num.toString();
  };

  return (
    <div className={`metric-card p-6 ${className}`}>
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      
      {/* Simple bar chart */}
      <div className="space-y-3">
        {data.map((item, index) => {
          const percentage = (item.value / chartMaxValue) * 100;
          
          return (
            <div key={index} className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-foreground">
                  {item.label}
                </span>
                {showValues && (
                  <span className="text-sm font-bold text-primary">
                    {formatNumber(item.value)}
                  </span>
                )}
              </div>
              
              {/* Bar */}
              <div className="w-full bg-gray-200 rounded-full h-4 relative overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-1000 ease-out relative"
                  style={{
                    width: `${Math.max(percentage, 2)}%`, // Minimum 2% width for visibility
                    backgroundColor: color,
                  }}
                >
                  {/* Gradient effect for better visual appeal */}
                  <div 
                    className="absolute inset-0 bg-gradient-to-r from-transparent to-white/20 rounded-full"
                  />
                </div>
              </div>
              
              {/* Percentage indicator */}
              <div className="text-xs text-muted-foreground text-right">
                {percentage.toFixed(1)}% of max
              </div>
            </div>
          );
        })}
      </div>
      
      {/* Legend */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <div 
            className="w-3 h-3 rounded-full" 
            style={{ backgroundColor: color }}
          />
          <span>Monthly performance trend</span>
        </div>
      </div>
    </div>
  );
};

export default SimpleChart;
