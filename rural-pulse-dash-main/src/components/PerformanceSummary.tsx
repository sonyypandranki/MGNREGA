// MGNREGA Performance Summary Component
import { Trophy, TrendingUp, Users, IndianRupee, Award, BarChart3, Target, Clock } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { MGNREGAPerformanceDatabase, getStateRanking, getDistrictRanking } from "@/data/mgnregaPerformanceData";

interface PerformanceSummaryProps {
  state: string;
  district: string;
  className?: string;
}

const PerformanceSummary = ({ state, district, className = "" }: PerformanceSummaryProps) => {
  const { t } = useLanguage();

  // Get performance data
  const performanceData = MGNREGAPerformanceDatabase[state]?.[district]?.[0];
  const stateRanking = getStateRanking();
  const districtRanking = getDistrictRanking(state);
  
  // Find current rankings
  const currentStateRank = stateRanking.find(s => s.state === state);
  const currentDistrictRank = districtRanking.find(d => d.district === district);

  // Calculate state averages
  const stateData = MGNREGAPerformanceDatabase[state];
  let stateAverages = {
    totalWorkdays: 0,
    totalWages: 0,
    averageUtilization: 0,
    averagePaymentTimeliness: 0,
    averageWomenParticipation: 0,
    districtCount: 0
  };

  if (stateData) {
    Object.values(stateData).forEach(districtDataArray => {
      const data = districtDataArray[0];
      stateAverages.totalWorkdays += data.totalWorkdays;
      stateAverages.totalWages += data.totalWages;
      stateAverages.averageUtilization += data.utilizationRate;
      stateAverages.averagePaymentTimeliness += data.paymentTimeliness;
      stateAverages.averageWomenParticipation += data.womenParticipation;
      stateAverages.districtCount++;
    });

    // Calculate averages
    stateAverages.totalWorkdays = Math.round(stateAverages.totalWorkdays / stateAverages.districtCount);
    stateAverages.totalWages = Math.round(stateAverages.totalWages / stateAverages.districtCount);
    stateAverages.averageUtilization = Math.round(stateAverages.averageUtilization / stateAverages.districtCount);
    stateAverages.averagePaymentTimeliness = Math.round(stateAverages.averagePaymentTimeliness / stateAverages.districtCount);
    stateAverages.averageWomenParticipation = Math.round(stateAverages.averageWomenParticipation / stateAverages.districtCount);
  }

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

  if (!performanceData) {
    return (
      <div className={`metric-card p-6 ${className}`}>
        <div className="text-center text-muted-foreground">
          <BarChart3 className="h-12 w-12 mx-auto mb-4 opacity-50" />
          <p>Performance data not available for {district}, {state}</p>
        </div>
      </div>
    );
  }

  // Calculate performance indicators
  const isAboveStateAverage = {
    workdays: performanceData.totalWorkdays > stateAverages.totalWorkdays,
    wages: performanceData.totalWages > stateAverages.totalWages,
    utilization: performanceData.utilizationRate > stateAverages.averageUtilization,
    paymentTimeliness: performanceData.paymentTimeliness > stateAverages.averagePaymentTimeliness,
    womenParticipation: performanceData.womenParticipation > stateAverages.averageWomenParticipation
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Overall Performance Score */}
      <div className="metric-card p-6">
        <div className="flex items-center gap-3 mb-4">
          <Trophy className="h-6 w-6 text-yellow-500" />
          <h3 className="text-xl font-semibold">Overall Performance Summary</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">
              #{currentDistrictRank?.rank || 'N/A'}
            </div>
            <p className="text-sm text-muted-foreground">District Rank in {state}</p>
            <div className="mt-2">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                (currentDistrictRank?.rank || 0) <= 2 ? 'bg-green-100 text-green-800' :
                (currentDistrictRank?.rank || 0) <= 5 ? 'bg-yellow-100 text-yellow-800' :
                'bg-red-100 text-red-800'
              }`}>
                {(currentDistrictRank?.rank || 0) <= 2 ? 'Top Performer' :
                 (currentDistrictRank?.rank || 0) <= 5 ? 'Good Performer' : 'Needs Improvement'}
              </span>
            </div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">
              #{currentStateRank?.rank || 'N/A'}
            </div>
            <p className="text-sm text-muted-foreground">State Rank Nationally</p>
            <div className="mt-2">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                (currentStateRank?.rank || 0) <= 3 ? 'bg-green-100 text-green-800' :
                (currentStateRank?.rank || 0) <= 7 ? 'bg-yellow-100 text-yellow-800' :
                'bg-red-100 text-red-800'
              }`}>
                {(currentStateRank?.rank || 0) <= 3 ? 'Leading State' :
                 (currentStateRank?.rank || 0) <= 7 ? 'Average State' : 'Below Average'}
              </span>
            </div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">
              {Math.round(currentDistrictRank?.score || 0)}
            </div>
            <p className="text-sm text-muted-foreground">Performance Score</p>
            <div className="mt-2">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-green-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min((currentDistrictRank?.score || 0), 100)}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Performance Indicators */}
      <div className="metric-card p-6">
        <div className="flex items-center gap-3 mb-4">
          <BarChart3 className="h-6 w-6 text-blue-600" />
          <h3 className="text-xl font-semibold">Key Performance Indicators</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-blue-600" />
              <span className="text-sm font-medium">Workdays Generated</span>
            </div>
            <div className="text-right">
              <div className="font-semibold">{formatNumber(performanceData.totalWorkdays)}</div>
              <div className={`text-xs ${isAboveStateAverage.workdays ? 'text-green-600' : 'text-red-600'}`}>
                {isAboveStateAverage.workdays ? '↑' : '↓'} vs state avg
              </div>
            </div>
          </div>
          
          <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
            <div className="flex items-center gap-2">
              <IndianRupee className="h-4 w-4 text-green-600" />
              <span className="text-sm font-medium">Wages Paid</span>
            </div>
            <div className="text-right">
              <div className="font-semibold">{formatCurrency(performanceData.totalWages)}</div>
              <div className={`text-xs ${isAboveStateAverage.wages ? 'text-green-600' : 'text-red-600'}`}>
                {isAboveStateAverage.wages ? '↑' : '↓'} vs state avg
              </div>
            </div>
          </div>
          
          <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-purple-600" />
              <span className="text-sm font-medium">Active Households</span>
            </div>
            <div className="text-right">
              <div className="font-semibold">{formatNumber(performanceData.activeHouseholds)}</div>
              <div className="text-xs text-muted-foreground">
                {Math.round((performanceData.activeHouseholds / performanceData.totalHouseholds) * 100)}% active
              </div>
            </div>
          </div>
          
          <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-orange-600" />
              <span className="text-sm font-medium">Fund Utilization</span>
            </div>
            <div className="text-right">
              <div className="font-semibold">{performanceData.utilizationRate}%</div>
              <div className={`text-xs ${isAboveStateAverage.utilization ? 'text-green-600' : 'text-red-600'}`}>
                {isAboveStateAverage.utilization ? '↑' : '↓'} vs state avg
              </div>
            </div>
          </div>
          
          <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-green-600" />
              <span className="text-sm font-medium">Payment Timeliness</span>
            </div>
            <div className="text-right">
              <div className="font-semibold">{performanceData.paymentTimeliness}%</div>
              <div className={`text-xs ${isAboveStateAverage.paymentTimeliness ? 'text-green-600' : 'text-red-600'}`}>
                {isAboveStateAverage.paymentTimeliness ? '↑' : '↓'} vs state avg
              </div>
            </div>
          </div>
          
          <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4 text-pink-600" />
              <span className="text-sm font-medium">Women Participation</span>
            </div>
            <div className="text-right">
              <div className="font-semibold">{performanceData.womenParticipation}%</div>
              <div className={`text-xs ${isAboveStateAverage.womenParticipation ? 'text-green-600' : 'text-red-600'}`}>
                {isAboveStateAverage.womenParticipation ? '↑' : '↓'} vs state avg
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* State Comparison */}
      <div className="metric-card p-6">
        <div className="flex items-center gap-3 mb-4">
          <Target className="h-6 w-6 text-purple-600" />
          <h3 className="text-xl font-semibold">State Comparison</h3>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
            <span className="font-medium">State Average Workdays</span>
            <span className="font-semibold">{formatNumber(stateAverages.totalWorkdays)}</span>
          </div>
          
          <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
            <span className="font-medium">State Average Wages</span>
            <span className="font-semibold">{formatCurrency(stateAverages.totalWages)}</span>
          </div>
          
          <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
            <span className="font-medium">State Average Utilization</span>
            <span className="font-semibold">{stateAverages.averageUtilization}%</span>
          </div>
          
          <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
            <span className="font-medium">State Average Payment Timeliness</span>
            <span className="font-semibold">{stateAverages.averagePaymentTimeliness}%</span>
          </div>
          
          <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
            <span className="font-medium">State Average Women Participation</span>
            <span className="font-semibold">{stateAverages.averageWomenParticipation}%</span>
          </div>
        </div>
      </div>

      {/* Performance Insights */}
      <div className="metric-card p-6">
        <div className="flex items-center gap-3 mb-4">
          <TrendingUp className="h-6 w-6 text-green-600" />
          <h3 className="text-xl font-semibold">Performance Insights</h3>
        </div>
        
        <div className="space-y-3 text-sm">
          {isAboveStateAverage.workdays && (
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
              <div>
                <strong>Workdays:</strong> {district} generates more workdays than the state average, indicating strong employment generation.
              </div>
            </div>
          )}
          
          {isAboveStateAverage.wages && (
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
              <div>
                <strong>Wages:</strong> Higher wage payments than state average show effective fund utilization and worker compensation.
              </div>
            </div>
          )}
          
          {isAboveStateAverage.utilization && (
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
              <div>
                <strong>Fund Utilization:</strong> Excellent fund utilization rate indicates efficient program implementation.
              </div>
            </div>
          )}
          
          {isAboveStateAverage.paymentTimeliness && (
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
              <div>
                <strong>Payment Timeliness:</strong> Better payment timeliness than state average ensures worker satisfaction.
              </div>
            </div>
          )}
          
          {isAboveStateAverage.womenParticipation && (
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
              <div>
                <strong>Gender Inclusion:</strong> Higher women participation than state average promotes social equity.
              </div>
            </div>
          )}
          
          {performanceData.womenParticipation >= 50 && (
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
              <div>
                <strong>Gender Balance:</strong> {performanceData.womenParticipation}% women participation exceeds the national target of 33%.
              </div>
            </div>
          )}
          
          {performanceData.utilizationRate >= 90 && (
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
              <div>
                <strong>Efficiency:</strong> {performanceData.utilizationRate}% fund utilization indicates excellent administrative efficiency.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PerformanceSummary;
