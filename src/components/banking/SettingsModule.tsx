import { useState } from "react";
import { motion } from "framer-motion";
import { Moon, Sun, Monitor, User, Bell, Shield, CreditCard, Globe, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

interface SettingsProps {
  onThemeChange?: (theme: 'light' | 'dark' | 'system') => void;
}

export function SettingsModule({ onThemeChange }: SettingsProps) {
  const [theme, setTheme] = useState<'light' | 'dark' | 'system'>('system');
  const [referralCode, setReferralCode] = useState("");
  const [showCreatorMode, setShowCreatorMode] = useState(false);
  const [balanceAdjustment, setBalanceAdjustment] = useState("");
  const { toast } = useToast();

  const handleThemeChange = (newTheme: 'light' | 'dark' | 'system') => {
    setTheme(newTheme);
    onThemeChange?.(newTheme);
    
    // Apply theme immediately
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    
    if (newTheme === 'dark') {
      root.classList.add('dark');
    } else if (newTheme === 'light') {
      root.classList.add('light');
    } else {
      // System theme
      const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      root.classList.add(isDark ? 'dark' : 'light');
    }

    toast({
      title: "Motyw zmieniony",
      description: `Ustawiono motyw: ${newTheme === 'system' ? 'systemowy' : newTheme === 'dark' ? 'ciemny' : 'jasny'}`,
    });
  };

  const handleReferralSubmit = () => {
    if (referralCode === "Kamil777") {
      setShowCreatorMode(true);
      toast({
        title: "🎉 Tryb twórcy aktywowany!",
        description: "Możesz teraz modyfikować saldo i statystyki w celach demonstracyjnych.",
      });
    } else {
      toast({
        title: "Błędny kod",
        description: "Wprowadzony kod polecający jest nieprawidłowy.",
        variant: "destructive"
      });
    }
  };

  const handleBalanceAdjustment = () => {
    const amount = parseFloat(balanceAdjustment);
    if (isNaN(amount)) {
      toast({
        title: "Błędna wartość",
        description: "Wprowadź prawidłową kwotę.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "⚠️ Saldo zmodyfikowane",
      description: `Dodano ${amount.toFixed(2)} PLN do salda (tryb demonstracyjny)`,
      variant: "destructive"
    });
    
    setBalanceAdjustment("");
  };

  return (
    <div className="space-y-6 p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-2"
      >
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <User className="h-6 w-6 text-primary" />
          Ustawienia
        </h1>
        <p className="text-muted-foreground">
          Zarządzaj swoim kontem i preferencjami
        </p>
      </motion.div>

      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="profile">Profil</TabsTrigger>
          <TabsTrigger value="appearance">Wygląd</TabsTrigger>
          <TabsTrigger value="security">Bezpieczeństwo</TabsTrigger>
          <TabsTrigger value="notifications">Powiadomienia</TabsTrigger>
          <TabsTrigger value="referral">Program poleceń</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="banking-card">
              <CardHeader>
                <CardTitle>Informacje osobiste</CardTitle>
                <CardDescription>
                  Aktualizuj swoje dane osobowe i kontaktowe
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">Imię</Label>
                    <Input id="firstName" defaultValue="Jan" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Nazwisko</Label>
                    <Input id="lastName" defaultValue="Kowalski" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" defaultValue="jan.kowalski@example.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Telefon</Label>
                  <Input id="phone" defaultValue="+48 123 456 789" />
                </div>
                <Button className="btn-primary">Zapisz zmiany</Button>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        <TabsContent value="appearance" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="banking-card">
              <CardHeader>
                <CardTitle>Motyw aplikacji</CardTitle>
                <CardDescription>
                  Wybierz preferowany motyw kolorystyczny
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-3 gap-4">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleThemeChange('light')}
                    className={`p-4 rounded-lg border-2 transition-colors ${
                      theme === 'light' ? 'border-primary bg-primary/5' : 'border-border'
                    }`}
                  >
                    <Sun className="h-8 w-8 mx-auto mb-2 text-yellow-500" />
                    <p className="text-sm font-medium">Jasny</p>
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleThemeChange('dark')}
                    className={`p-4 rounded-lg border-2 transition-colors ${
                      theme === 'dark' ? 'border-primary bg-primary/5' : 'border-border'
                    }`}
                  >
                    <Moon className="h-8 w-8 mx-auto mb-2 text-blue-500" />
                    <p className="text-sm font-medium">Ciemny</p>
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleThemeChange('system')}
                    className={`p-4 rounded-lg border-2 transition-colors ${
                      theme === 'system' ? 'border-primary bg-primary/5' : 'border-border'
                    }`}
                  >
                    <Monitor className="h-8 w-8 mx-auto mb-2 text-purple-500" />
                    <p className="text-sm font-medium">Systemowy</p>
                  </motion.button>
                </div>
              </CardContent>
            </Card>

            <Card className="banking-card">
              <CardHeader>
                <CardTitle>Język interfejsu</CardTitle>
                <CardDescription>
                  Wybierz preferowany język aplikacji
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Select defaultValue="pl">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pl">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">🇵🇱</span>
                        Polski
                      </div>
                    </SelectItem>
                    <SelectItem value="en">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">🇺🇸</span>
                        English
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-6"
          >
            <Card className="banking-card">
              <CardHeader>
                <CardTitle>Bezpieczeństwo konta</CardTitle>
                <CardDescription>
                  Zarządzaj bezpieczeństwem swojego konta
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Uwierzytelnianie dwuskładnikowe (2FA)</Label>
                    <p className="text-sm text-muted-foreground">
                      Dodaj dodatkową warstwę bezpieczeństwa
                    </p>
                  </div>
                  <Switch />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Powiadomienia o logowaniu</Label>
                    <p className="text-sm text-muted-foreground">
                      Otrzymuj alerty o nowych sesjach
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <Button variant="outline">Zmień hasło</Button>
              </CardContent>
            </Card>

            <Card className="banking-card">
              <CardHeader>
                <CardTitle>Limity transakcji</CardTitle>
                <CardDescription>
                  Ustaw dzienne limity dla różnych operacji
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="transferLimit">Limit przelewów dziennych</Label>
                  <Input id="transferLimit" defaultValue="10000" type="number" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="blikLimit">Limit BLIK dzienny</Label>
                  <Input id="blikLimit" defaultValue="5000" type="number" />
                </div>
                <Button className="btn-primary">Zapisz limity</Button>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="banking-card">
              <CardHeader>
                <CardTitle>Preferencje powiadomień</CardTitle>
                <CardDescription>
                  Wybierz, o czym chcesz być informowany
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { label: "Transakcje przychodzące", desc: "Powiadomienia o wpływach na konto" },
                  { label: "Transakcje wychodzące", desc: "Powiadomienia o wydatkach" },
                  { label: "Niski stan konta", desc: "Alert gdy saldo spadnie poniżej ustalonej kwoty" },
                  { label: "Promocje i oferty", desc: "Informacje o nowych produktach bankowych" },
                  { label: "Aktualizacje bezpieczeństwa", desc: "Ważne informacje dotyczące bezpieczeństwa" },
                ].map((notification, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div>
                      <Label>{notification.label}</Label>
                      <p className="text-sm text-muted-foreground">{notification.desc}</p>
                    </div>
                    <Switch defaultChecked={index < 3} />
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        <TabsContent value="referral" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-6"
          >
            <Card className="banking-card">
              <CardHeader>
                <CardTitle>Program poleceń</CardTitle>
                <CardDescription>
                  Wprowadź kod polecający aby otrzymać dodatkowe funkcje
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="referralCode">Kod polecający</Label>
                  <div className="flex gap-2">
                    <Input
                      id="referralCode"
                      placeholder="Wpisz kod polecający..."
                      value={referralCode}
                      onChange={(e) => setReferralCode(e.target.value)}
                    />
                    <Button onClick={handleReferralSubmit} disabled={!referralCode}>
                      Aktywuj
                    </Button>
                  </div>
                </div>
                
                {showCreatorMode && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="mt-6 p-4 rounded-lg border-2 border-warning bg-warning/5"
                  >
                    <div className="flex items-center gap-2 mb-4">
                      <Gift className="h-5 w-5 text-warning" />
                      <h3 className="font-semibold text-warning">Tryb twórcy aktywowany!</h3>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">
                      Uwaga: To jest tryb demonstracyjny. Możesz modyfikować saldo w celach prezentacyjnych.
                    </p>
                    
                    <div className="space-y-3">
                      <div className="space-y-2">
                        <Label htmlFor="balanceAdjustment">Dodaj do salda (PLN)</Label>
                        <div className="flex gap-2">
                          <Input
                            id="balanceAdjustment"
                            type="number"
                            placeholder="1000"
                            value={balanceAdjustment}
                            onChange={(e) => setBalanceAdjustment(e.target.value)}
                          />
                          <Button 
                            onClick={handleBalanceAdjustment} 
                            variant="outline"
                            disabled={!balanceAdjustment}
                          >
                            Dodaj
                          </Button>
                        </div>
                      </div>
                      
                      <Badge variant="destructive" className="text-xs">
                        Tryb demonstracyjny - zmiany nie są prawdziwe
                      </Badge>
                    </div>
                  </motion.div>
                )}
              </CardContent>
            </Card>

            <Card className="banking-card">
              <CardHeader>
                <CardTitle>Twój kod polecający</CardTitle>
                <CardDescription>
                  Poleć PEF Bank znajomym i otrzymaj korzyści
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center space-y-4">
                  <div className="text-2xl font-mono font-bold p-4 bg-primary/10 rounded-lg">
                    PEF-JAN-2024
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Za każdego poleconego klienta otrzymasz 100 PLN na konto!
                  </p>
                  <Button variant="outline">Skopiuj kod</Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>
      </Tabs>
    </div>
  );
}