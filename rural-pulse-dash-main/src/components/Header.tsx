import { useState } from "react";
import { Menu, Bell, Settings, X, Calendar, TrendingUp, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import LanguageSwitcher from "./LanguageSwitcher";
import { useLanguage } from "@/contexts/LanguageContext";
import { useToast } from "@/hooks/use-toast";
import dataGovLogo from "@/assets/data-gov-logo.png";

const Header = () => {
  const [notificationsEnabled, setNotificationsEnabled] = useState(() => {
    const saved = localStorage.getItem('mgnrega-notifications-enabled');
    return saved ? JSON.parse(saved) : true;
  });
  const [monthlyReports, setMonthlyReports] = useState(() => {
    const saved = localStorage.getItem('mgnrega-monthly-reports');
    return saved ? JSON.parse(saved) : true;
  });
  const [performanceAlerts, setPerformanceAlerts] = useState(() => {
    const saved = localStorage.getItem('mgnrega-performance-alerts');
    return saved ? JSON.parse(saved) : true;
  });

  // Auto-save notification preferences
  const handleNotificationsChange = (enabled: boolean) => {
    setNotificationsEnabled(enabled);
    localStorage.setItem('mgnrega-notifications-enabled', JSON.stringify(enabled));
  };

  const handleMonthlyReportsChange = (enabled: boolean) => {
    setMonthlyReports(enabled);
    localStorage.setItem('mgnrega-monthly-reports', JSON.stringify(enabled));
  };

  const handlePerformanceAlertsChange = (enabled: boolean) => {
    setPerformanceAlerts(enabled);
    localStorage.setItem('mgnrega-performance-alerts', JSON.stringify(enabled));
  };
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "December Performance Data Released",
      description: "View the latest MGNREGA performance metrics for your district",
      time: "2 hours ago",
      type: "info",
      unread: true
    },
    {
      id: 2,
      title: "Payment Delay Alert",
      description: "Wage payments are delayed by 3 days in your district",
      time: "1 day ago",
      type: "warning",
      unread: true
    },
    {
      id: 3,
      title: "New Scheme Announced",
      description: "Government announces enhanced MGNREGA benefits",
      time: "3 days ago",
      type: "info",
      unread: false
    }
  ]);
  const { t, language, setLanguage } = useLanguage();
  const { toast } = useToast();

  const markAsRead = (id: number) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === id 
          ? { ...notification, unread: false }
          : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notification => ({ ...notification, unread: false }))
    );
  };

  // Save preferences to localStorage
  const savePreferences = () => {
    localStorage.setItem('mgnrega-notifications-enabled', JSON.stringify(notificationsEnabled));
    localStorage.setItem('mgnrega-monthly-reports', JSON.stringify(monthlyReports));
    localStorage.setItem('mgnrega-performance-alerts', JSON.stringify(performanceAlerts));
    // Language is auto-saved by LanguageContext, no need to save here
    
    // Show success message using toast
    toast({
      title: t('preferencesSavedTitle'),
      description: t('preferencesSavedDesc'),
      duration: 3000,
    });
  };

  // Handle language change in settings
  const handleLanguageChange = (newLanguage: string) => {
    setLanguage(newLanguage);
    // Language is auto-saved by LanguageContext, no need to save here
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
          <div className="flex items-center gap-3">
            <img src={dataGovLogo} alt="Data.gov.in" className="h-8" />
            <div className="hidden md:block">
              <h1 className="text-lg font-bold text-primary">{t('appTitle')}</h1>
              <p className="text-xs text-muted-foreground">{t('appSubtitle')}</p>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          {/* Language Switcher */}
          <LanguageSwitcher />
          
          {/* Notifications Sheet */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-danger animate-pulse"></span>
              </Button>
            </SheetTrigger>
            <SheetContent className="w-full sm:max-w-md overflow-y-auto">
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  {t('notifications')}
                </SheetTitle>
                <SheetDescription>
                  {t('notificationsDesc')}
                </SheetDescription>
              </SheetHeader>
              
              <div className="mt-6 space-y-4">
                {notifications.map((notification) => (
                  <div 
                    key={notification.id}
                    className={`p-4 rounded-lg border ${
                      notification.unread ? 'bg-primary/5 border-primary/20' : 'bg-muted/50'
                    } transition-colors hover:bg-muted cursor-pointer`}
                    onClick={() => markAsRead(notification.id)}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`p-2 rounded-full ${
                        notification.type === 'warning' ? 'bg-warning/20' : 'bg-primary/20'
                      }`}>
                        {notification.type === 'warning' ? (
                          <AlertCircle className="h-4 w-4 text-warning" />
                        ) : (
                          <TrendingUp className="h-4 w-4 text-primary" />
                        )}
                      </div>
                      <div className="flex-1 space-y-1">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-semibold text-sm">{notification.title}</h4>
                          {notification.unread && (
                            <span className="h-2 w-2 rounded-full bg-primary mt-1 flex-shrink-0"></span>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {notification.description}
                        </p>
                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {notification.time}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <Button 
                variant="outline" 
                className="w-full mt-4"
                onClick={markAllAsRead}
              >
                {t('markAllAsRead')}
              </Button>
            </SheetContent>
          </Sheet>

          {/* Settings Sheet */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Settings className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent className="w-full sm:max-w-md overflow-y-auto">
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  {t('settings')}
                </SheetTitle>
                <SheetDescription>
                  {t('settingsDesc')}
                </SheetDescription>
              </SheetHeader>
              
              <div className="mt-6 space-y-6">
                {/* Notification Settings */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-sm">{t('notificationPreferences')}</h3>
                  <Separator />
                  
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="notifications" className="text-sm font-medium">
                        {t('enableNotifications')}
                      </Label>
                      <p className="text-xs text-muted-foreground">
                        {t('enableNotificationsDesc')}
                      </p>
                    </div>
                    <Switch 
                      id="notifications"
                      checked={notificationsEnabled}
                      onCheckedChange={handleNotificationsChange}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="monthly" className="text-sm font-medium">
                        {t('monthlyReportsLabel')}
                      </Label>
                      <p className="text-xs text-muted-foreground">
                        {t('monthlyReportsDesc')}
                      </p>
                    </div>
                    <Switch 
                      id="monthly"
                      checked={monthlyReports}
                      onCheckedChange={handleMonthlyReportsChange}
                      disabled={!notificationsEnabled}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="alerts" className="text-sm font-medium">
                        {t('performanceAlertsLabel')}
                      </Label>
                      <p className="text-xs text-muted-foreground">
                        {t('performanceAlertsDesc')}
                      </p>
                    </div>
                    <Switch 
                      id="alerts"
                      checked={performanceAlerts}
                      onCheckedChange={handlePerformanceAlertsChange}
                      disabled={!notificationsEnabled}
                    />
                  </div>
                </div>

                {/* Language Settings */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-sm">{t('languageRegion')}</h3>
                  <Separator />
                  
                  <div className="space-y-2">
                    <Label htmlFor="language" className="text-sm font-medium">
                      {t('preferredLanguage')}
                    </Label>
                    <select 
                      id="language"
                      value={language}
                      onChange={(e) => handleLanguageChange(e.target.value)}
                      className="w-full px-3 py-2 border rounded-md bg-background"
                    >
                      <option value="en">English</option>
                      <option value="hi">हिन्दी (Hindi)</option>
                    </select>
                  </div>
                </div>

                {/* Display Settings */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-sm">{t('display')}</h3>
                  <Separator />
                  
                  <div className="space-y-2">
                    <Label className="text-sm font-medium">
                      {t('dataDisplayFormat')}
                    </Label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="radio" name="format" defaultChecked />
                        <span className="text-sm">{t('indianFormat')}</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="radio" name="format" />
                        <span className="text-sm">{t('internationalFormat')}</span>
                      </label>
                    </div>
                  </div>
                </div>

                <Button className="w-full" onClick={savePreferences}>
                  {t('savePreferences')}
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
