// Comprehensive Performance Summary Page
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import PerformanceSummary from "./PerformanceSummary";
import StatePerformanceSummary from "./StatePerformanceSummary";
import { useLanguage } from "@/contexts/LanguageContext";
import { MGNREGAPerformanceDatabase } from "@/data/mgnregaPerformanceData";

const ComprehensivePerformanceSummary = () => {
  const { t } = useLanguage();
  const [selectedState, setSelectedState] = useState<string>("");
  const [selectedDistrict, setSelectedDistrict] = useState<string>("");

  // Get all available states
  const availableStates = Object.keys(MGNREGAPerformanceDatabase);
  
  // Get districts for selected state
  const availableDistricts = selectedState ? Object.keys(MGNREGAPerformanceDatabase[selectedState] || {}) : [];

  // Set default selections
  if (!selectedState && availableStates.length > 0) {
    setSelectedState(availableStates[0]);
  }
  
  if (!selectedDistrict && availableDistricts.length > 0) {
    setSelectedDistrict(availableDistricts[0]);
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="metric-card p-6">
        <h1 className="text-3xl font-bold text-primary mb-4">
          MGNREGA Performance Summary
        </h1>
        <p className="text-muted-foreground mb-6">
          Comprehensive performance analysis for states and districts based on official MGNREGA data
        </p>
        
        {/* State and District Selectors */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Select State</label>
            <Select value={selectedState} onValueChange={(value) => {
              setSelectedState(value);
              setSelectedDistrict(""); // Reset district when state changes
            }}>
              <SelectTrigger>
                <SelectValue placeholder="Choose a state" />
              </SelectTrigger>
              <SelectContent>
                {availableStates.map((state) => (
                  <SelectItem key={state} value={state}>
                    {state}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Select District</label>
            <Select 
              value={selectedDistrict} 
              onValueChange={setSelectedDistrict}
              disabled={!selectedState}
            >
              <SelectTrigger>
                <SelectValue placeholder="Choose a district" />
              </SelectTrigger>
              <SelectContent>
                {availableDistricts.map((district) => (
                  <SelectItem key={district} value={district}>
                    {district}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Performance Summary Tabs */}
      <Tabs defaultValue="state" className="w-full">
        <TabsList className="grid w-full grid-cols-2 lg:w-auto">
          <TabsTrigger value="state">State Performance</TabsTrigger>
          <TabsTrigger value="district">District Performance</TabsTrigger>
        </TabsList>
        
        <TabsContent value="state" className="mt-6">
          {selectedState ? (
            <StatePerformanceSummary state={selectedState} />
          ) : (
            <div className="metric-card p-6 text-center text-muted-foreground">
              <p>Please select a state to view performance summary</p>
            </div>
          )}
        </TabsContent>
        
        <TabsContent value="district" className="mt-6">
          {selectedState && selectedDistrict ? (
            <PerformanceSummary state={selectedState} district={selectedDistrict} />
          ) : (
            <div className="metric-card p-6 text-center text-muted-foreground">
              <p>Please select both state and district to view performance summary</p>
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Data Source Information */}
      <div className="metric-card p-6">
        <h3 className="text-lg font-semibold mb-4">Data Source Information</h3>
        <div className="space-y-3 text-sm text-muted-foreground">
          <p>
            <strong>Source:</strong> Mahatma Gandhi National Rural Employment Guarantee Act (MGNREGA) Performance Data
          </p>
          <p>
            <strong>Period:</strong> Financial Year 2024-25 (December 2024)
          </p>
          <p>
            <strong>Coverage:</strong> {availableStates.length} states, {Object.values(MGNREGAPerformanceDatabase).reduce((total, districts) => total + Object.keys(districts).length, 0)} districts
          </p>
          <p>
            <strong>Data Provider:</strong> Open Government Data (OGD) Platform India - data.gov.in
          </p>
          <p>
            <strong>Policy:</strong> National Data Sharing and Accessibility Policy (NDSAP)
          </p>
        </div>
      </div>
    </div>
  );
};

export default ComprehensivePerformanceSummary;
