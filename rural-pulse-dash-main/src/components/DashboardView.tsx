import { Briefcase, Users, IndianRupee, TrendingUp, Calendar, Award, RefreshCw, AlertCircle } from "lucide-react";
import AccessibleMetricCard from "./AccessibleMetricCard";
import SimpleChart from "./SimpleChart";
import DistrictComparison from "./DistrictComparison";
import MGNREGADescription from "./MGNREGADescription";
import EnhancedMGNREGADashboard from "./EnhancedMGNREGADashboard";
import PerformanceSummary from "./PerformanceSummary";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useMGNREGAData } from "@/hooks/useMGNREGAData";
import { useLanguage } from "@/contexts/LanguageContext";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { MGNREGAPerformanceDatabase } from "@/data/mgnregaPerformanceData";

interface DashboardViewProps {
  state: string;
  district: string;
}

const DashboardView = ({ state, district }: DashboardViewProps) => {
  const { t } = useLanguage();
  const { data, loading, error, lastUpdated, refresh, historicalData, comparisonData } = useMGNREGAData(district, state);

  // Check if we have real performance data
  const realPerformanceData = MGNREGAPerformanceDatabase[state]?.[district]?.[0];

  // Export report functionality
  const handleExportReport = () => {
    const reportData = {
      district,
      state,
      data,
      historicalData,
      comparisonData,
      generatedAt: new Date().toISOString(),
      reportTitle: `MGNREGA Performance Report - ${district}, ${state}`
    };

    const dataStr = JSON.stringify(reportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `MGNREGA_Report_${district}_${state}_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Share dashboard functionality
  const handleShareDashboard = async () => {
    const shareData = {
      title: `MGNREGA Performance Dashboard - ${district}, ${state}`,
      text: `Check out the MGNREGA performance data for ${district}, ${state}. View workdays, wages, and more!`,
      url: window.location.href
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.log('Error sharing:', err);
        fallbackShare(shareData);
      }
    } else {
      fallbackShare(shareData);
    }
  };

  const fallbackShare = (shareData: any) => {
    // Copy to clipboard
    navigator.clipboard.writeText(`${shareData.text}\n${shareData.url}`).then(() => {
      alert('Dashboard link copied to clipboard!');
    }).catch(() => {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = `${shareData.text}\n${shareData.url}`;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      alert('Dashboard link copied to clipboard!');
    });
  };

  // Show loading state
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center space-y-4">
          <RefreshCw className="h-8 w-8 animate-spin mx-auto text-primary" />
          <p className="text-lg font-medium">{t('loading')}</p>
          <p className="text-muted-foreground">{t('dataAsOf')} {new Date().toLocaleDateString()}</p>
          <div className="w-64 bg-gray-200 rounded-full h-2 mx-auto">
            <div className="bg-primary h-2 rounded-full animate-pulse" style={{width: '60%'}}></div>
          </div>
          <p className="text-sm text-muted-foreground">Loading MGNREGA data for {district}, {state}...</p>
        </div>
      </div>
    );
  }

  // Show error state
  if (error) {
    return (
      <div className="space-y-6">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            {error}. <Button variant="link" onClick={refresh} className="p-0 h-auto">{t('retry')}</Button>
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  // Use real data or fallback to mock data
  const metrics = data ? {
    workdays: {
      value: data.workdays,
      subtitle: t('totalPersonDays'),
      performance: data.workdays > 100000 ? "good" as const : data.workdays > 50000 ? "average" as const : "poor" as const,
      trend: "↑ 15% vs last month", // This would be calculated from historical data
      description: t('workdaysDescription')
    },
    wages: {
      value: data.wages,
      subtitle: t('totalWages'),
      performance: data.wages > 100000000 ? "good" as const : data.wages > 50000000 ? "average" as const : "poor" as const,
      trend: "↑ 8% vs last month",
      description: t('wagesDescription')
    },
    households: {
      value: data.households,
      subtitle: t('totalHouseholds'),
      performance: data.households > 50000 ? "good" as const : data.households > 25000 ? "average" as const : "poor" as const,
      trend: "↑ 12% vs last month",
      description: t('householdsDescription')
    },
    utilization: {
      value: `${data.utilization}%`,
      subtitle: t('utilizationRate'),
      performance: data.utilization > 80 ? "good" as const : data.utilization > 60 ? "average" as const : "poor" as const,
      trend: "↑ 5% vs last month",
      description: t('utilizationDescription')
    }
  } : {
    workdays: {
      value: "12.5 Lakh",
      subtitle: t('totalPersonDays'),
      performance: "good" as const,
      trend: "↑ 15% vs last month",
      description: t('workdaysDescription')
    },
    wages: {
      value: "₹245 Cr",
      subtitle: t('totalWages'),
      performance: "average" as const,
      trend: "↑ 8% vs last month",
      description: t('wagesDescription')
    },
    households: {
      value: "85,240",
      subtitle: t('totalHouseholds'),
      performance: "good" as const,
      trend: "↑ 12% vs last month",
      description: t('householdsDescription')
    },
    utilization: {
      value: "78%",
      subtitle: t('utilizationRate'),
      performance: "average" as const,
      trend: "↑ 5% vs last month",
      description: t('utilizationDescription')
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-primary mb-2">
            {district}, {state}
          </h1>
          <p className="text-muted-foreground flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            Data as of December 2024
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleExportReport}>
            {t('export')} Report
          </Button>
          <Button onClick={handleShareDashboard}>
            {t('share')} Dashboard
          </Button>
        </div>
      </div>

      {/* Overview Stats */}
      {realPerformanceData ? (
        <EnhancedMGNREGADashboard performanceData={realPerformanceData} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <AccessibleMetricCard
            title={t('workdaysGenerated')}
            value={metrics.workdays.value}
            subtitle={metrics.workdays.subtitle}
            icon={Briefcase}
            performance={metrics.workdays.performance}
            trend={metrics.workdays.trend}
            description={metrics.workdays.description}
            colorScheme="blue"
            visualIndicator="up"
          />
          <AccessibleMetricCard
            title={t('wagesPaid')}
            value={metrics.wages.value}
            subtitle={metrics.wages.subtitle}
            icon={IndianRupee}
            performance={metrics.wages.performance}
            trend={metrics.wages.trend}
            description={metrics.wages.description}
            colorScheme="green"
            visualIndicator="up"
          />
          <AccessibleMetricCard
            title={t('householdsBenefited')}
            value={metrics.households.value}
            subtitle={metrics.households.subtitle}
            icon={Users}
            performance={metrics.households.performance}
            trend={metrics.households.trend}
            description={metrics.households.description}
            colorScheme="yellow"
            visualIndicator="up"
          />
          <AccessibleMetricCard
            title={t('fundUtilization')}
            value={metrics.utilization.value}
            subtitle={metrics.utilization.subtitle}
            icon={TrendingUp}
            performance={metrics.utilization.performance}
            trend={metrics.utilization.trend}
            description={metrics.utilization.description}
            colorScheme="red"
            visualIndicator="up"
          />
        </div>
      )}

      {/* Detailed Tabs */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-5 lg:w-auto">
          <TabsTrigger value="overview">{t('overview')}</TabsTrigger>
          <TabsTrigger value="summary">Performance Summary</TabsTrigger>
          <TabsTrigger value="trends">{t('trends')}</TabsTrigger>
          <TabsTrigger value="comparison">{t('comparison')}</TabsTrigger>
          <TabsTrigger value="details">{t('details')}</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="space-y-4 mt-6">
          <div className="metric-card">
            <div className="flex items-center gap-2 mb-4">
              <Award className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-semibold">Performance Summary</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <span className="font-medium">Overall District Rank</span>
                <span className="text-2xl font-bold text-primary">#8</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <span className="font-medium">State Average Comparison</span>
                <span className="text-lg font-semibold text-success">Above Average</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <span className="font-medium">Payment Timeliness</span>
                <span className="text-lg font-semibold text-warning">85% on time</span>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="summary" className="mt-6">
          <PerformanceSummary state={state} district={district} />
        </TabsContent>
        
        <TabsContent value="trends" className="mt-6">
          <div className="space-y-6">
            <SimpleChart
              data={historicalData.map((item, index) => ({
                month: `${item.month}/${item.year}`,
                value: item.workdays,
                label: `${item.month}/${item.year}`
              }))}
              title={t('workdaysGenerated')}
              description={t('workdaysDescription')}
              color="#3b82f6"
            />
            <SimpleChart
              data={historicalData.map((item, index) => ({
                month: `${item.month}/${item.year}`,
                value: item.wages,
                label: `${item.month}/${item.year}`
              }))}
              title={t('wagesPaid')}
              description={t('wagesDescription')}
              color="#10b981"
            />
            <SimpleChart
              data={historicalData.map((item, index) => ({
                month: `${item.month}/${item.year}`,
                value: item.utilization,
                label: `${item.month}/${item.year}`
              }))}
              title={t('fundUtilization')}
              description={t('utilizationDescription')}
              color="#f59e0b"
            />
          </div>
        </TabsContent>
        
        <TabsContent value="comparison" className="mt-6">
          <DistrictComparison 
            data={comparisonData} 
            currentDistrict={district}
          />
        </TabsContent>
        
        <TabsContent value="details" className="mt-6">
          <MGNREGADescription />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default DashboardView;
