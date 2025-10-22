// State-Level Performance Summary Component
import { Trophy, TrendingUp, Users, IndianRupee, Award, BarChart3, Target, MapPin } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { MGNREGAPerformanceDatabase, getStateRanking } from "@/data/mgnregaPerformanceData";

interface StatePerformanceSummaryProps {
  state: string;
  className?: string;
}

const StatePerformanceSummary = ({ state, className = "" }: StatePerformanceSummaryProps) => {
  const { t } = useLanguage();

  // Get state ranking
  const stateRanking = getStateRanking();
  const currentStateRank = stateRanking.find(s => s.state === state);

  // Get state data
  const stateData = MGNREGAPerformanceDatabase[state];
  
  if (!stateData) {
    return (
      <div className={`metric-card p-6 ${className}`}>
        <div className="text-center text-muted-foreground">
          <MapPin className="h-12 w-12 mx-auto mb-4 opacity-50" />
          <p>Performance data not available for {state}</p>
        </div>
      </div>
    );
  }

  // Calculate state totals and averages
  let stateTotals = {
    totalWorkdays: 0,
    totalWages: 0,
    totalHouseholds: 0,
    totalActiveHouseholds: 0,
    totalFundsAllocated: 0,
    totalFundsUtilized: 0,
    totalAssetsCreated: 0,
    totalWorksCompleted: 0,
    districtCount: 0
  };

  let stateAverages = {
    utilizationRate: 0,
    paymentTimeliness: 0,
    womenParticipation: 0,
    averageDaysPerHousehold: 0,
    averageWagePerDay: 0
  };

  Object.values(stateData).forEach(districtDataArray => {
    const data = districtDataArray[0];
    stateTotals.totalWorkdays += data.totalWorkdays;
    stateTotals.totalWages += data.totalWages;
    stateTotals.totalHouseholds += data.totalHouseholds;
    stateTotals.totalActiveHouseholds += data.activeHouseholds;
    stateTotals.totalFundsAllocated += data.totalFundsAllocated;
    stateTotals.totalFundsUtilized += data.totalFundsUtilized;
    stateTotals.totalAssetsCreated += data.assetsCreated;
    stateTotals.totalWorksCompleted += data.worksCompleted;
    stateTotals.districtCount++;

    stateAverages.utilizationRate += data.utilizationRate;
    stateAverages.paymentTimeliness += data.paymentTimeliness;
    stateAverages.womenParticipation += data.womenParticipation;
    stateAverages.averageDaysPerHousehold += data.averageDaysPerHousehold;
    stateAverages.averageWagePerDay += data.averageWagePerDay;
  });

  // Calculate averages
  stateAverages.utilizationRate = Math.round(stateAverages.utilizationRate / stateTotals.districtCount);
  stateAverages.paymentTimeliness = Math.round(stateAverages.paymentTimeliness / stateTotals.districtCount);
  stateAverages.womenParticipation = Math.round(stateAverages.womenParticipation / stateTotals.districtCount);
  stateAverages.averageDaysPerHousehold = Math.round(stateAverages.averageDaysPerHousehold / stateTotals.districtCount);
  stateAverages.averageWagePerDay = Math.round(stateAverages.averageWagePerDay / stateTotals.districtCount);

  // Calculate overall state utilization
  const overallUtilizationRate = Math.round((stateTotals.totalFundsUtilized / stateTotals.totalFundsAllocated) * 100);
  const householdActivationRate = Math.round((stateTotals.totalActiveHouseholds / stateTotals.totalHouseholds) * 100);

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

  // Get top performing districts
  const districtRanking = Object.entries(stateData)
    .map(([districtName, districtDataArray]) => {
      const data = districtDataArray[0];
      const score = (
        (data.utilizationRate * 0.3) +
        (data.paymentTimeliness * 0.2) +
        (data.womenParticipation * 0.2) +
        ((data.activeHouseholds / data.totalHouseholds) * 100 * 0.3)
      );
      return { district: districtName, score, data };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  return (
    <div className={`space-y-6 ${className}`}>
      {/* State Overview */}
      <div className="metric-card p-6">
        <div className="flex items-center gap-3 mb-4">
          <Trophy className="h-6 w-6 text-yellow-500" />
          <h3 className="text-xl font-semibold">{state} - State Performance Summary</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">
              #{currentStateRank?.rank || 'N/A'}
            </div>
            <p className="text-sm text-muted-foreground">National Rank</p>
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
            <div className="text-3xl font-bold text-blue-600 mb-2">
              {stateTotals.districtCount}
            </div>
            <p className="text-sm text-muted-foreground">Districts Covered</p>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">
              {overallUtilizationRate}%
            </div>
            <p className="text-sm text-muted-foreground">Overall Utilization</p>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">
              {householdActivationRate}%
            </div>
            <p className="text-sm text-muted-foreground">Household Activation</p>
          </div>
        </div>
      </div>

      {/* State Totals */}
      <div className="metric-card p-6">
        <div className="flex items-center gap-3 mb-4">
          <BarChart3 className="h-6 w-6 text-blue-600" />
          <h3 className="text-xl font-semibold">State Totals</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="text-center p-4 rounded-lg bg-muted/50">
            <Calendar className="h-8 w-8 text-blue-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-blue-600 mb-1">
              {formatNumber(stateTotals.totalWorkdays)}
            </div>
            <p className="text-sm text-muted-foreground">Total Workdays</p>
          </div>
          
          <div className="text-center p-4 rounded-lg bg-muted/50">
            <IndianRupee className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-green-600 mb-1">
              {formatCurrency(stateTotals.totalWages)}
            </div>
            <p className="text-sm text-muted-foreground">Total Wages Paid</p>
          </div>
          
          <div className="text-center p-4 rounded-lg bg-muted/50">
            <Users className="h-8 w-8 text-purple-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-purple-600 mb-1">
              {formatNumber(stateTotals.totalActiveHouseholds)}
            </div>
            <p className="text-sm text-muted-foreground">Active Households</p>
          </div>
          
          <div className="text-center p-4 rounded-lg bg-muted/50">
            <Target className="h-8 w-8 text-orange-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-orange-600 mb-1">
              {formatNumber(stateTotals.totalAssetsCreated)}
            </div>
            <p className="text-sm text-muted-foreground">Assets Created</p>
          </div>
        </div>
      </div>

      {/* State Averages */}
      <div className="metric-card p-6">
        <div className="flex items-center gap-3 mb-4">
          <TrendingUp className="h-6 w-6 text-green-600" />
          <h3 className="text-xl font-semibold">State Averages</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
            <span className="font-medium">Average Utilization Rate</span>
            <span className="font-semibold text-green-600">{stateAverages.utilizationRate}%</span>
          </div>
          
          <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
            <span className="font-medium">Average Payment Timeliness</span>
            <span className="font-semibold text-blue-600">{stateAverages.paymentTimeliness}%</span>
          </div>
          
          <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
            <span className="font-medium">Average Women Participation</span>
            <span className="font-semibold text-purple-600">{stateAverages.womenParticipation}%</span>
          </div>
          
          <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
            <span className="font-medium">Average Days per Household</span>
            <span className="font-semibold text-orange-600">{stateAverages.averageDaysPerHousehold}</span>
          </div>
          
          <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
            <span className="font-medium">Average Wage per Day</span>
            <span className="font-semibold text-red-600">₹{stateAverages.averageWagePerDay}</span>
          </div>
          
          <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
            <span className="font-medium">Overall Performance Score</span>
            <span className="font-semibold text-primary">{Math.round(currentStateRank?.score || 0)}</span>
          </div>
        </div>
      </div>

      {/* Top Performing Districts */}
      <div className="metric-card p-6">
        <div className="flex items-center gap-3 mb-4">
          <Award className="h-6 w-6 text-yellow-500" />
          <h3 className="text-xl font-semibold">Top Performing Districts</h3>
        </div>
        
        <div className="space-y-4">
          {districtRanking.map((district, index) => (
            <div key={district.district} className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                  index === 0 ? 'bg-yellow-500' : index === 1 ? 'bg-gray-400' : 'bg-orange-500'
                }`}>
                  {index + 1}
                </div>
                <div>
                  <div className="font-semibold">{district.district}</div>
                  <div className="text-sm text-muted-foreground">
                    {formatNumber(district.data.totalWorkdays)} workdays • {formatCurrency(district.data.totalWages)} wages
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-semibold text-green-600">{Math.round(district.score)}</div>
                <div className="text-xs text-muted-foreground">Performance Score</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* State Insights */}
      <div className="metric-card p-6">
        <div className="flex items-center gap-3 mb-4">
          <TrendingUp className="h-6 w-6 text-green-600" />
          <h3 className="text-xl font-semibold">State Performance Insights</h3>
        </div>
        
        <div className="space-y-3 text-sm">
          {stateAverages.womenParticipation >= 50 && (
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
              <div>
                <strong>Gender Inclusion:</strong> {stateAverages.womenParticipation}% average women participation exceeds the national target of 33%.
              </div>
            </div>
          )}
          
          {stateAverages.utilizationRate >= 90 && (
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
              <div>
                <strong>Fund Efficiency:</strong> {stateAverages.utilizationRate}% average utilization indicates excellent fund management.
              </div>
            </div>
          )}
          
          {stateAverages.paymentTimeliness >= 90 && (
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
              <div>
                <strong>Payment Efficiency:</strong> {stateAverages.paymentTimeliness}% average payment timeliness ensures worker satisfaction.
              </div>
            </div>
          )}
          
          {householdActivationRate >= 70 && (
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
              <div>
                <strong>Program Reach:</strong> {householdActivationRate}% household activation shows strong program penetration.
              </div>
            </div>
          )}
          
          {stateTotals.totalAssetsCreated > 1000 && (
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
              <div>
                <strong>Infrastructure Development:</strong> {formatNumber(stateTotals.totalAssetsCreated)} assets created contribute to rural development.
              </div>
            </div>
          )}
          
          {(currentStateRank?.rank || 0) <= 5 && (
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
              <div>
                <strong>National Standing:</strong> Ranked #{currentStateRank?.rank} nationally, indicating strong overall performance.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StatePerformanceSummary;
