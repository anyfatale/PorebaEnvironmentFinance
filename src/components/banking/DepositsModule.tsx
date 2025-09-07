import { useState } from "react";
import { motion } from "framer-motion";
import { PiggyBank, TrendingUp, Calendar, Calculator, Plus, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { useToast } from "@/hooks/use-toast";

const mockDeposits = [
  {
    id: "dep1",
    name: "Lokata Zielona Przyszłość",
    amount: 10000,
    rate: 6.5,
    termMonths: 12,
    startDate: "2024-01-15",
    maturityDate: "2025-01-15",
    status: "active",
    autoRenewal: true
  },
  {
    id: "dep2", 
    name: "Lokata Eco Standard",
    amount: 5000,
    rate: 5.8,
    termMonths: 6,
    startDate: "2024-06-10",
    maturityDate: "2024-12-10",
    status: "matured",
    autoRenewal: false
  }
];

const depositProducts = [
  {
    id: "eco-standard",
    name: "Lokata Eco Standard",
    minAmount: 1000,
    maxAmount: 100000,
    rates: {
      3: 4.5,
      6: 5.8,
      12: 6.2,
      24: 6.8
    },
    features: ["Kapitalizacja miesięczna", "Możliwość przedterminowego zerwania", "Ekologiczna inwestycja"]
  },
  {
    id: "green-future",
    name: "Lokata Zielona Przyszłość",
    minAmount: 5000,
    maxAmount: 500000,
    rates: {
      6: 6.0,
      12: 6.5,
      24: 7.2,
      36: 7.8
    },
    features: ["Najwyższe oprocentowanie", "Finansowanie projektów ekologicznych", "Kapitalizacja kwartalna"]
  }
];

export function DepositsModule() {
  const [activeTab, setActiveTab] = useState("current");
  const [selectedProduct, setSelectedProduct] = useState(depositProducts[0]);
  const [depositAmount, setDepositAmount] = useState([10000]);
  const [depositTerm, setDepositTerm] = useState("12");
  const [showBalances, setShowBalances] = useState(true);
  const { toast } = useToast();

  const calculateReturn = () => {
    const amount = depositAmount[0];
    const termKey = parseInt(depositTerm) as keyof typeof selectedProduct.rates;
    const rate = selectedProduct.rates[termKey] || 0;
    const months = parseInt(depositTerm);
    
    const annualReturn = (amount * rate) / 100;
    const totalReturn = (annualReturn * months) / 12;
    const finalAmount = amount + totalReturn;
    
    return { totalReturn, finalAmount, monthlyReturn: totalReturn / months };
  };

  const handleCreateDeposit = () => {
    const amount = depositAmount[0];
    if (amount < selectedProduct.minAmount) {
      toast({
        title: "Kwota za niska",
        description: `Minimalna kwota lokaty to ${selectedProduct.minAmount.toLocaleString()} PLN`,
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Lokata założona!",
      description: `Założono lokatę na kwotę ${amount.toLocaleString()} PLN na ${depositTerm} miesięcy`,
    });
  };

  const { totalReturn, finalAmount, monthlyReturn } = calculateReturn();

  return (
    <div className="space-y-6 p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-2"
      >
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <PiggyBank className="h-6 w-6 text-primary" />
          Lokaty terminowe
        </h1>
        <p className="text-muted-foreground">
          Pomnażaj swoje oszczędności w sposób odpowiedzialny ekologicznie
        </p>
      </motion.div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="current">Moje lokaty</TabsTrigger>
          <TabsTrigger value="new">Nowa lokata</TabsTrigger>
          <TabsTrigger value="calculator">Kalkulator</TabsTrigger>
        </TabsList>

        <TabsContent value="current" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Twoje lokaty</h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowBalances(!showBalances)}
              >
                {showBalances ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {mockDeposits.map((deposit, index) => (
                <motion.div
                  key={deposit.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 * index }}
                >
                  <Card className="banking-card">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{deposit.name}</CardTitle>
                        <Badge 
                          variant={deposit.status === 'active' ? 'default' : 'secondary'}
                          className={deposit.status === 'active' ? 'bg-success text-success-foreground' : ''}
                        >
                          {deposit.status === 'active' ? 'Aktywna' : 'Dojrzała'}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Kwota</p>
                          <p className="font-semibold text-lg">
                            {showBalances 
                              ? new Intl.NumberFormat('pl-PL', {
                                  style: 'currency',
                                  currency: 'PLN'
                                }).format(deposit.amount)
                              : "••••••••"
                            }
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Oprocentowanie</p>
                          <p className="font-semibold text-lg text-success">
                            {deposit.rate}% rocznie
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Okres</p>
                          <p className="font-medium">{deposit.termMonths} miesięcy</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Zapadalność</p>
                          <p className="font-medium">
                            {new Date(deposit.maturityDate).toLocaleDateString('pl-PL')}
                          </p>
                        </div>
                      </div>

                      {showBalances && (
                        <div className="pt-2 border-t">
                          <p className="text-sm text-muted-foreground">Przewidywany zysk</p>
                          <p className="font-bold text-success">
                            +{new Intl.NumberFormat('pl-PL', {
                              style: 'currency',
                              currency: 'PLN'
                            }).format((deposit.amount * deposit.rate * deposit.termMonths) / (100 * 12))}
                          </p>
                        </div>
                      )}

                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="flex-1">
                          Szczegóły
                        </Button>
                        {deposit.status === 'matured' && (
                          <Button size="sm" className="flex-1 btn-primary">
                            Odnów
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {mockDeposits.length === 0 && (
              <div className="text-center py-8">
                <PiggyBank className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Brak aktywnych lokat</h3>
                <p className="text-muted-foreground mb-4">
                  Rozpocznij oszczędzanie z naszymi ekologicznymi lokatami
                </p>
                <Button onClick={() => setActiveTab("new")} className="btn-primary">
                  <Plus className="h-4 w-4 mr-2" />
                  Załóż pierwszą lokatę
                </Button>
              </div>
            )}
          </motion.div>
        </TabsContent>

        <TabsContent value="new" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid gap-6 lg:grid-cols-2"
          >
            {/* Product Selection */}
            <Card className="banking-card">
              <CardHeader>
                <CardTitle>Wybierz produkt</CardTitle>
                <CardDescription>
                  Porównaj nasze ekologiczne lokaty terminowe
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {depositProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * index }}
                  >
                    <div
                      className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                        selectedProduct.id === product.id 
                          ? 'border-primary bg-primary/5' 
                          : 'border-border hover:border-primary/50'
                      }`}
                      onClick={() => setSelectedProduct(product)}
                    >
                      <h3 className="font-semibold mb-2">{product.name}</h3>
                      <div className="grid grid-cols-2 gap-2 text-sm text-muted-foreground mb-3">
                        <span>Min: {product.minAmount.toLocaleString()} PLN</span>
                        <span>Max: {product.maxAmount.toLocaleString()} PLN</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {product.features.map((feature, i) => (
                          <Badge key={i} variant="outline" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </CardContent>
            </Card>

            {/* Deposit Configuration */}
            <Card className="banking-card">
              <CardHeader>
                <CardTitle>Konfiguracja lokaty</CardTitle>
                <CardDescription>
                  Ustaw kwotę i okres lokaty
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <Label>Kwota lokaty: {depositAmount[0].toLocaleString()} PLN</Label>
                  <Slider
                    value={depositAmount}
                    onValueChange={setDepositAmount}
                    min={selectedProduct.minAmount}
                    max={selectedProduct.maxAmount}
                    step={1000}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>{selectedProduct.minAmount.toLocaleString()} PLN</span>
                    <span>{selectedProduct.maxAmount.toLocaleString()} PLN</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <Label htmlFor="depositTerm">Okres lokaty</Label>
                  <Select value={depositTerm} onValueChange={setDepositTerm}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(selectedProduct.rates).map(([months, rate]) => (
                        <SelectItem key={months} value={months}>
                          <div className="flex items-center justify-between w-full">
                            <span>{months} miesięcy</span>
                            <span className="text-success font-semibold ml-4">
                              {rate}% rocznie
                            </span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="p-4 rounded-lg bg-success/5 border border-success/20">
                  <h3 className="font-semibold text-success mb-2">Przewidywane zyski</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Zysk miesięczny:</span>
                      <span className="font-semibold">
                        {new Intl.NumberFormat('pl-PL', {
                          style: 'currency',
                          currency: 'PLN'
                        }).format(monthlyReturn)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Zysk całkowity:</span>
                      <span className="font-semibold">
                        {new Intl.NumberFormat('pl-PL', {
                          style: 'currency',
                          currency: 'PLN'
                        }).format(totalReturn)}
                      </span>
                    </div>
                    <div className="flex justify-between border-t pt-2">
                      <span>Kwota po zakończeniu:</span>
                      <span className="font-bold text-lg">
                        {new Intl.NumberFormat('pl-PL', {
                          style: 'currency',
                          currency: 'PLN'
                        }).format(finalAmount)}
                      </span>
                    </div>
                  </div>
                </div>

                <Button onClick={handleCreateDeposit} className="w-full btn-primary">
                  <PiggyBank className="h-4 w-4 mr-2" />
                  Załóż lokatę
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        <TabsContent value="calculator" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="banking-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calculator className="h-5 w-5" />
                  Kalkulator lokat
                </CardTitle>
                <CardDescription>
                  Sprawdź, ile możesz zarobić na różnych lokatach
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Calculator className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Zaawansowany kalkulator</h3>
                  <p className="text-muted-foreground mb-4">
                    Porównaj różne scenariusze inwestycyjne i znajdź najlepszą opcję
                  </p>
                  <Button variant="outline">
                    Uruchom kalkulator
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>
      </Tabs>
    </div>
  );
}