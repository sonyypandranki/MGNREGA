import { useState } from "react";
import { MapPin, Search, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";
import { getAllStates, getAllDistricts, getTotalDistricts } from "@/data/indiaStatesDistricts";
import { detectLocation, validateLocation } from "@/services/enhancedGeolocationApi";

interface DistrictSelectorProps {
  onSelect: (state: string, district: string) => void;
}

const DistrictSelector = ({ onSelect }: DistrictSelectorProps) => {
  const [selectedState, setSelectedState] = useState<string>("");
  const [selectedDistrict, setSelectedDistrict] = useState<string>("");
  const [isLocating, setIsLocating] = useState(false);
  const { toast } = useToast();
  const { t } = useLanguage();

  // Get all states and districts from the complete database
  const states = getAllStates();
  const totalDistricts = getTotalDistricts();
  

  const handleStateChange = (value: string) => {
    setSelectedState(value);
    setSelectedDistrict("");
  };

  const handleSubmit = () => {
    if (selectedState && selectedDistrict) {
      onSelect(selectedState, selectedDistrict);
    }
  };



  const handleGeolocation = async () => {
    setIsLocating(true);
    
    try {
      // Show loading message
      toast({
        title: t('detectingLocation'),
        description: "Detecting your location across all Indian states and districts...",
        duration: 3000,
      });

      // Use enhanced location detection
      const result = await detectLocation();
      
      if (result && validateLocation(result.state, result.district)) {
        setSelectedState(result.state);
        setSelectedDistrict(result.district);
        
        toast({
          title: t('locationDetected'),
          description: `${result.district}, ${result.state} (${result.method})`,
          duration: 3000,
        });
        
        // Auto-submit after a short delay
        setTimeout(() => {
          onSelect(result.state, result.district);
        }, 200);
      } else {
        toast({
          title: t('locationNotAvailable'),
          description: "Location detected but not available in our database. Please select manually.",
          duration: 5000,
        });
      }
    } catch (error) {
      console.error('Location detection error:', error);
      toast({
        title: t('locationError'),
        description: "Failed to detect location. Please select your state and district manually.",
        duration: 5000,
      });
    } finally {
      setIsLocating(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto animate-fade-in">
      <div className="metric-card space-y-4">
        <div className="flex items-center gap-2 mb-4">
          <MapPin className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-semibold">{t('selectDistrict')}</h2>
        </div>
        
        <div className="text-sm text-muted-foreground mb-4">
          <p>Covering all {states.length} states and union territories with {totalDistricts} districts across India</p>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">{t('selectState')}</label>
            <Select value={selectedState} onValueChange={handleStateChange}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder={t('chooseState')} />
              </SelectTrigger>
              <SelectContent className="bg-popover z-50">
                {states.map((state) => (
                  <SelectItem key={state} value={state}>
                    {state}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">{t('selectDistrict')}</label>
            <Select 
              value={selectedDistrict} 
              onValueChange={setSelectedDistrict}
              disabled={!selectedState}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder={t('chooseDistrict')} />
              </SelectTrigger>
              <SelectContent className="bg-popover z-50">
                {selectedState && getAllDistricts(selectedState)?.map((district) => (
                  <SelectItem key={district} value={district}>
                    {district}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Button 
            onClick={handleSubmit}
            disabled={!selectedState || !selectedDistrict}
            className="w-full"
            size="lg"
          >
            <Search className="mr-2 h-4 w-4" />
            {t('dashboard')}
          </Button>
        </div>

        <div className="pt-4 border-t">
          <Button 
            variant="outline" 
            className="w-full" 
            size="lg"
            onClick={handleGeolocation}
            disabled={isLocating}
          >
            {isLocating ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                <span className="flex items-center gap-2">
                  {t('detectingLocation')}
                  <span className="text-xs opacity-70">(This may take a few seconds)</span>
                </span>
              </>
            ) : (
              <>
                <MapPin className="mr-2 h-4 w-4" />
                {t('useMyLocation')}
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DistrictSelector;
