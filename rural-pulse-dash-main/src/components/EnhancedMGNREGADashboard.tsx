// Enhanced MGNREGA Performance Dashboard Component
import { Users, IndianRupee, Calendar, TrendingUp, Award, Clock, Target, BarChart3 } from "lucide-react";
import AccessibleMetricCard from "./AccessibleMetricCard";
import { useLanguage } from "@/contexts/LanguageContext";
import { MGNREGAPerformanceData } from "@/data/mgnregaPerformanceData";

interface EnhancedMGNREGADashboardProps {
  performanceData: MGNREGAPerformanceData;
  className?: string;
}

const EnhancedMGNREGADashboard = ({ performanceData, className = "" }: EnhancedMGNREGADashboardProps) => {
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

  // Calculate performance indicators
  const householdActivationRate = (performanceData.activeHouseholds / performanceData.totalHouseholds) * 100;
  const averageWagePerDay = performanceData.totalWages / performanceData.totalWorkdays;

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Core Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <AccessibleMetricCard
          title="Total Workdays Generated"
          value={formatNumber(performanceData.totalWorkdays)}
          subtitle={`${performanceData.averageDaysPerHousehold} days per household`}
          icon={Calendar}
          performance={performanceData.totalWorkdays > 3000000 ? "good" : performanceData.totalWorkdays > 2000000 ? "average" : "poor"}
          description="Total number of workdays created under MGNREGA"
          colorScheme="blue"
          visualIndicator="up"
        />
        
        <AccessibleMetricCard
          title="Total Wages Paid"
          value={formatCurrency(performanceData.totalWages)}
          subtitle={`₹${performanceData.averageWagePerDay} per day`}
          icon={IndianRupee}
          performance={performanceData.totalWages > 1500000000 ? "good" : performanceData.totalWages > 1000000000 ? "average" : "poor"}
          description="Total amount paid to workers for their work"
          colorScheme="green"
          visualIndicator="up"
        />
        
        <AccessibleMetricCard
          title="Active Households"
          value={formatNumber(performanceData.activeHouseholds)}
          subtitle={`${householdActivationRate.toFixed(1)}% of total households`}
          icon={Users}
          performance={householdActivationRate > 80 ? "good" : householdActivationRate > 60 ? "average" : "poor"}
          description="Number of households that participated in MGNREGA"
          colorScheme="yellow"
          visualIndicator="up"
        />
        
        <AccessibleMetricCard
          title="Fund Utilization"
          value={`${performanceData.utilizationRate}%`}
          subtitle={`₹${formatCurrency(performanceData.totalFundsUtilized)} utilized`}
          icon={TrendingUp}
          performance={performanceData.utilizationRate > 90 ? "good" : performanceData.utilizationRate > 70 ? "average" : "poor"}
          description="Percentage of allocated funds actually used"
          colorScheme="red"
          visualIndicator="up"
        />
      </div>

      {/* Gender and Social Inclusion Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="metric-card p-6">
          <div className="flex items-center gap-3 mb-4">
            <Users className="h-6 w-6 text-purple-600" />
            <h3 className="text-xl font-semibold">Gender Participation</h3>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Women Participation</span>
              <span className="text-lg font-bold text-purple-600">{performanceData.womenParticipation}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="bg-purple-500 h-3 rounded-full transition-all duration-500"
                style={{ width: `${performanceData.womenParticipation}%` }}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Men Participation</span>
              <span className="text-lg font-bold text-blue-600">{performanceData.menParticipation}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="bg-blue-500 h-3 rounded-full transition-all duration-500"
                style={{ width: `${performanceData.menParticipation}%` }}
              />
            </div>
          </div>
        </div>

        <div className="metric-card p-6">
          <div className="flex items-center gap-3 mb-4">
            <Award className="h-6 w-6 text-orange-600" />
            <h3 className="text-xl font-semibold">Social Inclusion</h3>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">SC Households</span>
              <span className="text-sm font-bold">{formatNumber(performanceData.scHouseholds)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">ST Households</span>
              <span className="text-sm font-bold">{formatNumber(performanceData.stHouseholds)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">OBC Households</span>
              <span className="text-sm font-bold">{formatNumber(performanceData.obcHouseholds)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">General Households</span>
              <span className="text-sm font-bold">{formatNumber(performanceData.generalHouseholds)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quality and Timeliness Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="metric-card p-6">
          <div className="flex items-center gap-3 mb-4">
            <Clock className="h-6 w-6 text-green-600" />
            <h3 className="text-lg font-semibold">Payment Timeliness</h3>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">
              {performanceData.paymentTimeliness}%
            </div>
            <p className="text-sm text-muted-foreground">
              Payments made on time
            </p>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
              <div 
                className="bg-green-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${performanceData.paymentTimeliness}%` }}
              />
            </div>
          </div>
        </div>

        <div className="metric-card p-6">
          <div className="flex items-center gap-3 mb-4">
            <Target className="h-6 w-6 text-blue-600" />
            <h3 className="text-lg font-semibold">Assets Created</h3>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">
              {formatNumber(performanceData.assetsCreated)}
            </div>
            <p className="text-sm text-muted-foreground">
              Infrastructure assets created
            </p>
          </div>
        </div>

        <div className="metric-card p-6">
          <div className="flex items-center gap-3 mb-4">
            <BarChart3 className="h-6 w-6 text-purple-600" />
            <h3 className="text-lg font-semibold">Works Completed</h3>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">
              {formatNumber(performanceData.worksCompleted)}
            </div>
            <p className="text-sm text-muted-foreground">
              Development works completed
            </p>
          </div>
        </div>
      </div>

      {/* Financial Summary */}
      <div className="metric-card p-6">
        <div className="flex items-center gap-3 mb-4">
          <IndianRupee className="h-6 w-6 text-green-600" />
          <h3 className="text-xl font-semibold">Financial Summary</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600 mb-1">
              {formatCurrency(performanceData.totalFundsAllocated)}
            </div>
            <p className="text-sm text-muted-foreground">Total Funds Allocated</p>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600 mb-1">
              {formatCurrency(performanceData.totalFundsUtilized)}
            </div>
            <p className="text-sm text-muted-foreground">Funds Utilized</p>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600 mb-1">
              {formatCurrency(performanceData.totalFundsAllocated - performanceData.totalFundsUtilized)}
            </div>
            <p className="text-sm text-muted-foreground">Funds Remaining</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnhancedMGNREGADashboard;
