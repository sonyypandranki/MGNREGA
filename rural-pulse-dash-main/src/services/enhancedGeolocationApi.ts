// Enhanced Geolocation Service for India
// Handles location detection across all 28 states and 8 union territories

import { getAllStates, getAllDistricts } from '@/data/indiaStatesDistricts';

export interface LocationResult {
  state: string;
  district: string;
  city?: string;
  coordinates?: {
    latitude: number;
    longitude: number;
  };
  method: 'gps_reverse_geocoding' | 'ip_fallback' | 'manual';
  confidence: 'high' | 'medium' | 'low';
}

// State name normalization and mapping
const STATE_NAME_MAPPINGS: Record<string, string> = {
  // Common variations
  'andhra pradesh': 'Andhra Pradesh',
  'arunachal pradesh': 'Arunachal Pradesh',
  'assam': 'Assam',
  'bihar': 'Bihar',
  'chhattisgarh': 'Chhattisgarh',
  'goa': 'Goa',
  'gujarat': 'Gujarat',
  'haryana': 'Haryana',
  'himachal pradesh': 'Himachal Pradesh',
  'jharkhand': 'Jharkhand',
  'karnataka': 'Karnataka',
  'kerala': 'Kerala',
  'madhya pradesh': 'Madhya Pradesh',
  'maharashtra': 'Maharashtra',
  'manipur': 'Manipur',
  'meghalaya': 'Meghalaya',
  'mizoram': 'Mizoram',
  'nagaland': 'Nagaland',
  'odisha': 'Odisha',
  'punjab': 'Punjab',
  'rajasthan': 'Rajasthan',
  'sikkim': 'Sikkim',
  'tamil nadu': 'Tamil Nadu',
  'telangana': 'Telangana',
  'tripura': 'Tripura',
  'uttar pradesh': 'Uttar Pradesh',
  'uttarakhand': 'Uttarakhand',
  'west bengal': 'West Bengal',
  
  // Union Territories
  'andaman and nicobar islands': 'Andaman and Nicobar Islands',
  'chandigarh': 'Chandigarh',
  'dadra and nagar haveli and daman and diu': 'Dadra and Nagar Haveli and Daman and Diu',
  'delhi': 'Delhi',
  'jammu and kashmir': 'Jammu and Kashmir',
  'ladakh': 'Ladakh',
  'lakshadweep': 'Lakshadweep',
  'puducherry': 'Puducherry',
  
  // Alternative names
  'orissa': 'Odisha',
  'bombay': 'Maharashtra',
  'madras': 'Tamil Nadu',
  'calcutta': 'West Bengal',
  'bangalore': 'Karnataka',
  'bangaluru': 'Karnataka',
  'mumbai': 'Maharashtra',
  'delhi ncr': 'Delhi',
  'nct of delhi': 'Delhi',
  'new delhi': 'Delhi',
  'pondicherry': 'Puducherry',
  'puducherry': 'Puducherry',
  'j&k': 'Jammu and Kashmir',
  'jammu kashmir': 'Jammu and Kashmir',
  'a&n islands': 'Andaman and Nicobar Islands',
  'andaman nicobar': 'Andaman and Nicobar Islands',
  'dnh': 'Dadra and Nagar Haveli and Daman and Diu',
  'daman diu': 'Dadra and Nagar Haveli and Daman and Diu'
};

// District name mappings for common variations
const DISTRICT_NAME_MAPPINGS: Record<string, Record<string, string>> = {
  'Karnataka': {
    'bangalore': 'Bengaluru Urban',
    'bangaluru': 'Bengaluru Urban',
    'bangalore urban': 'Bengaluru Urban',
    'bangalore rural': 'Bengaluru Rural',
    'mysore': 'Mysuru',
    'mangalore': 'Dakshina Kannada',
    'hubli': 'Dharwad',
    'belgaum': 'Belagavi',
    'gulbarga': 'Kalaburagi',
    'bellary': 'Ballari'
  },
  'Tamil Nadu': {
    'madras': 'Chennai',
    'trichy': 'Tiruchirappalli',
    'trichinopoly': 'Tiruchirappalli',
    'allahabad': 'Prayagraj'
  },
  'Maharashtra': {
    'bombay': 'Mumbai City',
    'bombay city': 'Mumbai City',
    'bombay suburban': 'Mumbai Suburban',
    'pune': 'Pune',
    'nagpur': 'Nagpur',
    'nashik': 'Nashik',
    'aurangabad': 'Aurangabad',
    'solapur': 'Solapur',
    'amravati': 'Amravati',
    'kolhapur': 'Kolhapur'
  },
  'Delhi': {
    'new delhi': 'New Delhi',
    'delhi': 'Central Delhi',
    'nct delhi': 'Central Delhi'
  },
  'West Bengal': {
    'calcutta': 'Kolkata',
    'calcutta city': 'Kolkata'
  },
  'Odisha': {
    'orissa': 'Odisha',
    'cuttack': 'Cuttack',
    'bhubaneswar': 'Khordha'
  },
  'Puducherry': {
    'pondicherry': 'Puducherry',
    'pondy': 'Puducherry'
  }
};

// Normalize state name
export const normalizeStateName = (name: string): string => {
  if (!name) return '';
  
  const lower = name.toLowerCase().trim();
  return STATE_NAME_MAPPINGS[lower] || 
    name.split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
};

// Normalize district name
export const normalizeDistrictName = (stateName: string, districtName: string): string => {
  if (!districtName) return '';
  
  const stateMappings = DISTRICT_NAME_MAPPINGS[stateName];
  if (stateMappings) {
    const lower = districtName.toLowerCase().trim();
    const mapped = stateMappings[lower];
    if (mapped) return mapped;
  }
  
  return districtName.split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
};

// Find matching state from detected location
export const findMatchingState = (detectedState: string): string => {
  const normalized = normalizeStateName(detectedState);
  const allStates = getAllStates();
  
  // Exact match
  if (allStates.includes(normalized)) {
    return normalized;
  }
  
  // Fuzzy matching
  const lower = normalized.toLowerCase();
  const match = allStates.find(state => 
    state.toLowerCase() === lower ||
    state.toLowerCase().includes(lower) ||
    lower.includes(state.toLowerCase())
  );
  
  return match || '';
};

// Find matching district from detected location
export const findMatchingDistrict = (stateName: string, detectedDistrict: string): string => {
  if (!stateName) return '';
  
  const districts = getAllDistricts(stateName);
  if (!districts.length) return '';
  
  const normalized = normalizeDistrictName(stateName, detectedDistrict);
  
  // Exact match
  if (districts.includes(normalized)) {
    return normalized;
  }
  
  // Fuzzy matching
  const lower = normalized.toLowerCase();
  const match = districts.find(district => 
    district.toLowerCase() === lower ||
    district.toLowerCase().includes(lower) ||
    lower.includes(district.toLowerCase()) ||
    // Handle common abbreviations
    (lower.includes('city') && district.toLowerCase().includes('urban')) ||
    (lower.includes('rural') && district.toLowerCase().includes('rural'))
  );
  
  return match || districts[0]; // Return first district as fallback
};

// Enhanced reverse geocoding with better India-specific handling
export const reverseGeocode = async (latitude: number, longitude: number): Promise<LocationResult | null> => {
  try {
    // Use BigDataCloud API (free tier, no key required)
    const url = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`;
    
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Reverse geocoding failed: ${response.status}`);
    }
    
    const data = await response.json();
    
    // Extract location information
    const state = data.principalSubdivision || data.adminArea1 || '';
    const city = data.locality || data.city || data.localityInfo?.administrativeAreaLevel2?.name || '';
    
    // Find matching state and district
    const matchedState = findMatchingState(state);
    if (!matchedState) {
      return null;
    }
    
    const matchedDistrict = findMatchingDistrict(matchedState, city);
    
    return {
      state: matchedState,
      district: matchedDistrict,
      city: city,
      coordinates: { latitude, longitude },
      method: 'gps_reverse_geocoding',
      confidence: 'high'
    };
    
  } catch (error) {
    console.error('Reverse geocoding error:', error);
    return null;
  }
};

// Enhanced IP-based geolocation with better India handling
export const ipFallback = async (): Promise<LocationResult | null> => {
  try {
    // Use ipwho.is API (free, no key required)
    const response = await fetch('https://ipwho.is/');
    if (!response.ok) {
      throw new Error(`IP geolocation failed: ${response.status}`);
    }
    
    const data = await response.json();
    
    if (!data.success) {
      throw new Error('IP geolocation unsuccessful');
    }
    
    // Extract location information
    const state = data.region || data.regionName || '';
    const city = data.city || '';
    
    // Find matching state and district
    const matchedState = findMatchingState(state);
    if (!matchedState) {
      return null;
    }
    
    const matchedDistrict = findMatchingDistrict(matchedState, city);
    
    return {
      state: matchedState,
      district: matchedDistrict,
      city: city,
      coordinates: data.latitude && data.longitude ? {
        latitude: data.latitude,
        longitude: data.longitude
      } : undefined,
      method: 'ip_fallback',
      confidence: 'medium'
    };
    
  } catch (error) {
    console.error('IP geolocation error:', error);
    return null;
  }
};

// Main geolocation function with enhanced detection
export const detectLocation = async (): Promise<LocationResult | null> => {
  try {
    // First try GPS-based reverse geocoding if available
    if (navigator.geolocation) {
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(
          resolve,
          reject,
          {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 300000 // 5 minutes
          }
        );
      });
      
      const result = await reverseGeocode(position.coords.latitude, position.coords.longitude);
      if (result) {
        return result;
      }
    }
    
    // Fallback to IP-based geolocation
    const result = await ipFallback();
    if (result) {
      return result;
    }
    
    return null;
    
  } catch (error) {
    console.error('Location detection error:', error);
    return null;
  }
};

// Validate if detected location exists in our database
export const validateLocation = (state: string, district: string): boolean => {
  const allStates = getAllStates();
  if (!allStates.includes(state)) {
    return false;
  }
  
  const districts = getAllDistricts(state);
  return districts.includes(district);
};

export default {
  detectLocation,
  reverseGeocode,
  ipFallback,
  validateLocation,
  normalizeStateName,
  normalizeDistrictName,
  findMatchingState,
  findMatchingDistrict
};
