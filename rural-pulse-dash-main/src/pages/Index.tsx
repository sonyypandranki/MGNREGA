import { useState } from "react";
import Header from "@/components/Header";
import DistrictSelector from "@/components/DistrictSelector";
import DashboardView from "@/components/DashboardView";
import ruralBg from "@/assets/rural-bg.jpg";

const Index = () => {
  const [selectedLocation, setSelectedLocation] = useState<{
    state: string;
    district: string;
  } | null>(null);

  const handleLocationSelect = (state: string, district: string) => {
    setSelectedLocation({ state, district });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section with Background */}
      <div 
        className="relative bg-gradient-to-b from-primary/5 to-background"
        style={{
          backgroundImage: `url(${ruralBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundBlendMode: 'overlay',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 to-background"></div>
        
        <div className="relative container mx-auto px-4 pt-12 pb-16">
          {!selectedLocation ? (
            <div className="space-y-8">
              <div className="text-center space-y-4 animate-slide-up">
                <h1 className="text-4xl md:text-5xl font-bold text-primary">
                  Know Your District's MGNREGA Performance
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                  Access transparent data on employment generation, wage distribution, and fund utilization in your district
                </p>
              </div>
              
              <DistrictSelector onSelect={handleLocationSelect} />
              
              {/* Quick Info Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-12">
                <div className="metric-card text-center animate-scale-in" style={{ animationDelay: '0.1s' }}>
                  <div className="text-3xl font-bold text-primary mb-2">100+</div>
                  <div className="text-sm text-muted-foreground">Districts Covered</div>
                </div>
                <div className="metric-card text-center animate-scale-in" style={{ animationDelay: '0.2s' }}>
                  <div className="text-3xl font-bold text-primary mb-2">Real-time</div>
                  <div className="text-sm text-muted-foreground">Data Updates</div>
                </div>
                <div className="metric-card text-center animate-scale-in" style={{ animationDelay: '0.3s' }}>
                  <div className="text-3xl font-bold text-primary mb-2">Transparent</div>
                  <div className="text-sm text-muted-foreground">Open Data</div>
                </div>
              </div>
            </div>
          ) : (
            <DashboardView 
              state={selectedLocation.state} 
              district={selectedLocation.district} 
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default Index;
