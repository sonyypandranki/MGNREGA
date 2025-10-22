// Multilingual translations for Hindi and English
export interface Translations {
  // Common
  loading: string;
  error: string;
  retry: string;
  refresh: string;
  share: string;
  export: string;
  back: string;
  next: string;
  previous: string;
  close: string;
  
  // Navigation
  home: string;
  dashboard: string;
  about: string;
  help: string;
  settings: string;
  
  // District Selection
  selectDistrict: string;
  selectState: string;
  chooseState: string;
  chooseDistrict: string;
  useMyLocation: string;
  detectingLocation: string;
  locationDetected: string;
  locationError: string;
  geolocationNotSupported: string;
  
  // Dashboard
  mgnregaPerformance: string;
  dataAsOf: string;
  workdaysGenerated: string;
  wagesPaid: string;
  householdsBenefited: string;
  fundUtilization: string;
  totalPersonDays: string;
  totalWages: string;
  totalHouseholds: string;
  utilizationRate: string;
  
  // Performance levels
  good: string;
  average: string;
  poor: string;
  excellent: string;
  
  // Descriptions for low-literacy users
  workdaysDescription: string;
  wagesDescription: string;
  householdsDescription: string;
  utilizationDescription: string;
  
  // Tabs
  overview: string;
  trends: string;
  comparison: string;
  details: string;
  
  // Trends
  historicalTrends: string;
  performanceOverTime: string;
  monthlyComparison: string;
  
  // Comparison
  districtComparison: string;
  stateRanking: string;
  topPerformers: string;
  
  // Notifications
  dataUpdated: string;
  newDataAvailable: string;
  performanceAlert: string;
  
  // Help
  whatIsMgnrega: string;
  howToRead: string;
  understandingMetrics: string;
  gettingHelp: string;

  // Header and Settings
  appTitle: string;
  appSubtitle: string;
  notifications: string;
  notificationsDesc: string;
  markAllAsRead: string;
  settings: string;
  settingsDesc: string;
  notificationPreferences: string;
  enableNotifications: string;
  enableNotificationsDesc: string;
  monthlyReportsLabel: string;
  monthlyReportsDesc: string;
  performanceAlertsLabel: string;
  performanceAlertsDesc: string;
  languageRegion: string;
  preferredLanguage: string;
  display: string;
  dataDisplayFormat: string;
  indianFormat: string;
  internationalFormat: string;
  savePreferences: string;
  preferencesSavedTitle: string;
  preferencesSavedDesc: string;
}

export const translations: Record<string, Translations> = {
  en: {
    // Common
    loading: "Loading...",
    error: "Something went wrong",
    retry: "Try Again",
    refresh: "Refresh",
    share: "Share",
    export: "Export",
    back: "Back",
    next: "Next",
    previous: "Previous",
    close: "Close",
    
    // Navigation
    home: "Home",
    dashboard: "Dashboard",
    about: "About",
    help: "Help",
    settings: "Settings",
    
    // District Selection
    selectDistrict: "Select Your District",
    selectState: "Select State",
    chooseState: "Choose your state",
    chooseDistrict: "Choose your district",
    useMyLocation: "Use My Current Location",
    detectingLocation: "Detecting location...",
    locationDetected: "Location detected",
    locationError: "Unable to get your location",
    geolocationNotSupported: "Location services not supported",
    
    // Dashboard
    mgnregaPerformance: "MGNREGA Performance",
    dataAsOf: "Data as of",
    workdaysGenerated: "Workdays Generated",
    wagesPaid: "Wages Paid",
    householdsBenefited: "Households Benefited",
    fundUtilization: "Fund Utilization",
    totalPersonDays: "Total person-days of work",
    totalWages: "Total wages paid",
    totalHouseholds: "Total households benefited",
    utilizationRate: "Fund utilization rate",
    
    // Performance levels
    good: "Good",
    average: "Average",
    poor: "Poor",
    excellent: "Excellent",
    
    // Descriptions for low-literacy users
    workdaysDescription: "Number of days people worked under MGNREGA in your district",
    wagesDescription: "Total money paid to workers in your district",
    householdsDescription: "Number of families who got work under MGNREGA",
    utilizationDescription: "How much of the allocated money was used for work",
    
    // Tabs
    overview: "Overview",
    trends: "Trends",
    comparison: "Comparison",
    details: "Details",
    
    // Trends
    historicalTrends: "Historical Trends",
    performanceOverTime: "Performance Over Time",
    monthlyComparison: "Monthly Comparison",
    
    // Comparison
    districtComparison: "District Comparison",
    stateRanking: "State Ranking",
    topPerformers: "Top Performers",
    
    // Notifications
    dataUpdated: "Data Updated",
    newDataAvailable: "New data available",
    performanceAlert: "Performance Alert",
    
    // Help
    whatIsMgnrega: "What is MGNREGA?",
    howToRead: "How to Read This Dashboard",
    understandingMetrics: "Understanding the Numbers",
    gettingHelp: "Getting Help",

    // Header and Settings
    appTitle: "Our Voice, Our Rights",
    appSubtitle: "MGNREGA Performance Dashboard",
    notifications: "Notifications",
    notificationsDesc: "Stay updated with MGNREGA performance alerts",
    markAllAsRead: "Mark All as Read",
    settings: "Settings",
    settingsDesc: "Customize your dashboard preferences",
    notificationPreferences: "Notification Preferences",
    enableNotifications: "Enable Notifications",
    enableNotificationsDesc: "Receive updates about MGNREGA performance",
    monthlyReportsLabel: "Monthly Reports",
    monthlyReportsDesc: "Get monthly performance summaries",
    performanceAlertsLabel: "Performance Alerts",
    performanceAlertsDesc: "Alerts for delays or issues",
    languageRegion: "Language & Region",
    preferredLanguage: "Preferred Language",
    display: "Display",
    dataDisplayFormat: "Data Display Format",
    indianFormat: "Lakhs/Crores (Indian)",
    internationalFormat: "Millions/Billions (International)",
    savePreferences: "Save Preferences",
    preferencesSavedTitle: "Preferences Saved",
    preferencesSavedDesc: "Your preferences have been saved successfully!",
  },
  
  hi: {
    // Common
    loading: "लोड हो रहा है...",
    error: "कुछ गलत हुआ",
    retry: "फिर से कोशिश करें",
    refresh: "ताज़ा करें",
    share: "साझा करें",
    export: "निर्यात करें",
    back: "वापस",
    next: "आगे",
    previous: "पिछला",
    close: "बंद करें",
    
    // Navigation
    home: "होम",
    dashboard: "डैशबोर्ड",
    about: "के बारे में",
    help: "मदद",
    settings: "सेटिंग्स",
    
    // District Selection
    selectDistrict: "अपना जिला चुनें",
    selectState: "राज्य चुनें",
    chooseState: "अपना राज्य चुनें",
    chooseDistrict: "अपना जिला चुनें",
    useMyLocation: "मेरी वर्तमान स्थिति का उपयोग करें",
    detectingLocation: "स्थिति का पता लगाया जा रहा है...",
    locationDetected: "स्थिति का पता चल गया",
    locationError: "आपकी स्थिति का पता नहीं लग सका",
    geolocationNotSupported: "स्थिति सेवाएं समर्थित नहीं हैं",
    
    // Dashboard
    mgnregaPerformance: "मनरेगा प्रदर्शन",
    dataAsOf: "डेटा तक",
    workdaysGenerated: "कार्यदिवस उत्पन्न",
    wagesPaid: "मजदूरी का भुगतान",
    householdsBenefited: "लाभान्वित परिवार",
    fundUtilization: "फंड उपयोग",
    totalPersonDays: "कुल व्यक्ति-दिन कार्य",
    totalWages: "कुल मजदूरी भुगतान",
    totalHouseholds: "कुल लाभान्वित परिवार",
    utilizationRate: "फंड उपयोग दर",
    
    // Performance levels
    good: "अच्छा",
    average: "औसत",
    poor: "कम",
    excellent: "उत्कृष्ट",
    
    // Descriptions for low-literacy users
    workdaysDescription: "आपके जिले में मनरेगा के तहत लोगों ने कितने दिन काम किया",
    wagesDescription: "आपके जिले में कामगारों को कुल कितना पैसा दिया गया",
    householdsDescription: "मनरेगा के तहत काम पाने वाले परिवारों की संख्या",
    utilizationDescription: "आवंटित पैसे का कितना हिस्सा काम के लिए इस्तेमाल हुआ",
    
    // Tabs
    overview: "अवलोकन",
    trends: "रुझान",
    comparison: "तुलना",
    details: "विवरण",
    
    // Trends
    historicalTrends: "ऐतिहासिक रुझान",
    performanceOverTime: "समय के साथ प्रदर्शन",
    monthlyComparison: "मासिक तुलना",
    
    // Comparison
    districtComparison: "जिला तुलना",
    stateRanking: "राज्य रैंकिंग",
    topPerformers: "शीर्ष प्रदर्शक",
    
    // Notifications
    dataUpdated: "डेटा अपडेट",
    newDataAvailable: "नया डेटा उपलब्ध",
    performanceAlert: "प्रदर्शन चेतावनी",
    
    // Help
    whatIsMgnrega: "मनरेगा क्या है?",
    howToRead: "इस डैशबोर्ड को कैसे पढ़ें",
    understandingMetrics: "संख्याओं को समझना",
    gettingHelp: "मदद प्राप्त करना",

    // Header and Settings
    appTitle: "हमारी आवाज़, हमारे अधिकार",
    appSubtitle: "मनरेगा प्रदर्शन डैशबोर्ड",
    notifications: "सूचनाएँ",
    notificationsDesc: "मनरेगा प्रदर्शन अलर्ट से अपडेट रहें",
    markAllAsRead: "सभी को पढ़ा चिह्नित करें",
    settings: "सेटिंग्स",
    settingsDesc: "अपने डैशबोर्ड वरीयताओं को अनुकूलित करें",
    notificationPreferences: "सूचना वरीयताएँ",
    enableNotifications: "सूचनाएँ सक्षम करें",
    enableNotificationsDesc: "मनरेगा प्रदर्शन पर अपडेट प्राप्त करें",
    monthlyReportsLabel: "मासिक रिपोर्ट",
    monthlyReportsDesc: "मासिक प्रदर्शन सारांश प्राप्त करें",
    performanceAlertsLabel: "प्रदर्शन अलर्ट",
    performanceAlertsDesc: "विलंब या समस्याओं के लिए अलर्ट",
    languageRegion: "भाषा और क्षेत्र",
    preferredLanguage: "पसंदीदा भाषा",
    display: "प्रदर्शन",
    dataDisplayFormat: "डेटा प्रदर्शन प्रारूप",
    indianFormat: "लाख/करोड़ (भारतीय)",
    internationalFormat: "मिलियन/बिलियन (अंतर्राष्ट्रीय)",
    savePreferences: "वरीयताएँ सहेजें",
    preferencesSavedTitle: "वरीयताएँ सहेजी गईं",
    preferencesSavedDesc: "आपकी वरीयताएँ सफलतापूर्वक सहेजी गई हैं!",
  }
};

export const getTranslation = (key: keyof Translations, language: string = 'en'): string => {
  return translations[language]?.[key] || translations.en[key] || key;
};

export default translations;
