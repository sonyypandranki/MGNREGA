// District Comparison Component for low-literacy users
import { Trophy, TrendingUp, Users, IndianRupee, Award } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { DistrictComparison as DistrictComparisonType } from "@/services/mgnregaApi";

interface DistrictComparisonProps {
  data: DistrictComparisonType[];
  currentDistrict: string;
  className?: string;
}

const DistrictComparison = ({ data, currentDistrict, className = "" }: DistrictComparisonProps) => {
  const { t } = useLanguage();
  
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

  // Format currency in Indian style
  const formatCurrency = (num: number): string => {
    if (num >= 10000000) { // 1 crore
      return `₹${(num / 10000000).toFixed(1)} Cr`;
    } else if (num >= 100000) { // 1 lakh
      return `₹${(num / 100000).toFixed(1)} L`;
    } else if (num >= 1000) {
      return `₹${(num / 1000).toFixed(1)}K`;
    }
    return `₹${num}`;
  };

  // Get current district data
  const currentDistrictData = data.find(d => d.district === currentDistrict);
  const currentRank = currentDistrictData?.rank || 0;

  // Get top 5 districts
  const topDistricts = data.slice(0, 5);

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Current District Performance */}
      {currentDistrictData && (
        <div className="metric-card p-6">
          <div className="flex items-center gap-3 mb-4">
            <Award className="h-6 w-6 text-primary" />
            <h3 className="text-xl font-semibold">{t('districtComparison')}</h3>
          </div>
          
          <div className="bg-primary/5 rounded-lg p-4 mb-4">
            <div className="text-center">
              <h4 className="text-lg font-semibold text-primary mb-2">
                {currentDistrict}
              </h4>
              <div className="text-3xl font-bold text-primary mb-2">
                #{currentRank}
              </div>
              <p className="text-sm text-muted-foreground">
                {currentRank === 1 ? "Top performer!" : 
                 currentRank <= 3 ? "Among top performers" :
                 currentRank <= 5 ? "Good performance" : "Needs improvement"}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground">
                {formatNumber(currentDistrictData.workdays)}
              </div>
              <div className="text-xs text-muted-foreground">Workdays</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground">
                {formatCurrency(currentDistrictData.wages)}
              </div>
              <div className="text-xs text-muted-foreground">Wages</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground">
                {formatNumber(currentDistrictData.households)}
              </div>
              <div className="text-xs text-muted-foreground">Households</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground">
                {currentDistrictData.utilization}%
              </div>
              <div className="text-xs text-muted-foreground">Utilization</div>
            </div>
          </div>
        </div>
      )}

      {/* Top Performers */}
      <div className="metric-card p-6">
        <div className="flex items-center gap-3 mb-4">
          <Trophy className="h-6 w-6 text-yellow-500" />
          <h3 className="text-xl font-semibold">{t('topPerformers')}</h3>
        </div>
        
        <div className="space-y-3">
          {topDistricts.map((district, index) => {
            const isCurrentDistrict = district.district === currentDistrict;
            const rank = index + 1;
            
            return (
              <div 
                key={district.district}
                className={`flex items-center justify-between p-3 rounded-lg transition-colors ${
                  isCurrentDistrict 
                    ? 'bg-primary/10 border-2 border-primary' 
                    : 'bg-gray-50 hover:bg-gray-100'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                    rank === 1 ? 'bg-yellow-500 text-white' :
                    rank === 2 ? 'bg-gray-400 text-white' :
                    rank === 3 ? 'bg-orange-500 text-white' :
                    'bg-gray-200 text-gray-700'
                  }`}>
                    {rank}
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">
                      {district.district}
                      {isCurrentDistrict && (
                        <span className="ml-2 text-xs bg-primary text-white px-2 py-1 rounded">
                          Your District
                        </span>
                      )}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {formatNumber(district.workdays)} workdays
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-sm font-semibold text-foreground">
                    {formatCurrency(district.wages)}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {district.utilization}% utilization
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Performance Insights */}
      <div className="metric-card p-6">
        <h3 className="text-lg font-semibold mb-4">Performance Insights</h3>
        <div className="space-y-3 text-sm">
          <div className="flex items-start gap-2">
            <TrendingUp className="h-4 w-4 text-green-500 mt-0.5" />
            <div>
              <strong>Best performing district:</strong> {topDistricts[0]?.district} with {formatNumber(topDistricts[0]?.workdays || 0)} workdays
            </div>
          </div>
          
          {currentDistrictData && (
            <div className="flex items-start gap-2">
              <Users className="h-4 w-4 text-blue-500 mt-0.5" />
              <div>
                <strong>Your district rank:</strong> #{currentRank} out of {data.length} districts
              </div>
            </div>
          )}
          
          <div className="flex items-start gap-2">
            <IndianRupee className="h-4 w-4 text-green-500 mt-0.5" />
            <div>
              <strong>Average wages per district:</strong> {formatCurrency(
                data.reduce((sum, d) => sum + d.wages, 0) / data.length
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DistrictComparison;
