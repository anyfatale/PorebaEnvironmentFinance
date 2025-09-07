import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Smartphone, RefreshCw, Shield, Clock, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

interface BlikCodeProps {
  onCodeGenerated?: (code: string) => void;
  onCodeConfirmed?: (amount: number) => void;
}

export function BlikCode({ onCodeGenerated, onCodeConfirmed }: BlikCodeProps) {
  const [blikCode, setBlikCode] = useState<string>("");
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [isActive, setIsActive] = useState(false);
  const [amount, setAmount] = useState<string>("");
  const [pin, setPin] = useState<string>("");
  const [showConfirmation, setShowConfirmation] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => {
          if (time <= 1) {
            setIsActive(false);
            setBlikCode("");
            toast({
              title: "Kod BLIK wygasł",
              description: "Wygeneruj nowy kod, aby kontynuować.",
              variant: "destructive"
            });
            return 0;
          }
          return time - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, toast]);

  const generateBlikCode = () => {
    const newCode = Math.floor(100000 + Math.random() * 900000).toString();
    setBlikCode(newCode);
    setTimeLeft(120); // 2 minutes
    setIsActive(true);
    setShowConfirmation(false);
    onCodeGenerated?.(newCode);
    
    toast({
      title: "Kod BLIK wygenerowany",
      description: `Twój kod: ${newCode}. Ważny przez 2 minuty.`,
    });
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleConfirmPayment = () => {
    if (!pin || pin.length !== 4) {
      toast({
        title: "Błędny PIN",
        description: "Wprowadź 4-cyfrowy PIN do BLIK.",
        variant: "destructive"
      });
      return;
    }

    if (!amount || parseFloat(amount) <= 0) {
      toast({
        title: "Błędna kwota",
        description: "Wprowadź prawidłową kwotę do zapłaty.",
        variant: "destructive"
      });
      return;
    }

    // Simulate payment confirmation
    setIsActive(false);
    setBlikCode("");
    setTimeLeft(0);
    setShowConfirmation(true);
    onCodeConfirmed?.(parseFloat(amount));

    toast({
      title: "Płatność potwierdzona",
      description: `Zapłacono ${parseFloat(amount).toFixed(2)} PLN za pomocą BLIK.`,
    });

    // Reset form
    setTimeout(() => {
      setAmount("");
      setPin("");
      setShowConfirmation(false);
    }, 3000);
  };

  const progressPercentage = isActive ? ((120 - timeLeft) / 120) * 100 : 0;

  return (
    <div className="space-y-6 p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-2"
      >
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Smartphone className="h-6 w-6 text-primary" />
          BLIK
        </h1>
        <p className="text-muted-foreground">
          Bezpieczne płatności mobilne w czasie rzeczywistym
        </p>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* BLIK Code Generator */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="banking-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-success" />
                Kod BLIK
              </CardTitle>
              <CardDescription>
                Wygeneruj 6-cyfrowy kod do płatności
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <AnimatePresence mode="wait">
                {!isActive ? (
                  <motion.div
                    key="generate"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="text-center space-y-4"
                  >
                    <div className="w-24 h-24 mx-auto rounded-full bg-muted flex items-center justify-center">
                      <Smartphone className="h-12 w-12 text-muted-foreground" />
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Kliknij poniżej, aby wygenerować kod BLIK
                    </p>
                    <Button onClick={generateBlikCode} className="w-full btn-primary">
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Generuj kod BLIK
                    </Button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="active"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="text-center space-y-4"
                  >
                    <div className="relative">
                      <div className="w-32 h-32 mx-auto rounded-full bg-gradient-success flex items-center justify-center relative overflow-hidden">
                        <span className="text-2xl font-mono font-bold text-white z-10">
                          {blikCode}
                        </span>
                        <svg className="absolute inset-0 w-full h-full -rotate-90">
                          <circle
                            cx="50%"
                            cy="50%"
                            r="45"
                            stroke="rgba(255,255,255,0.3)"
                            strokeWidth="4"
                            fill="none"
                          />
                          <motion.circle
                            cx="50%"
                            cy="50%"
                            r="45"
                            stroke="white"
                            strokeWidth="4"
                            fill="none"
                            strokeDasharray="283"
                            strokeDashoffset={283 - (283 * progressPercentage) / 100}
                            initial={{ strokeDashoffset: 283 }}
                            animate={{ strokeDashoffset: 283 - (283 * progressPercentage) / 100 }}
                            transition={{ duration: 0.5 }}
                          />
                        </svg>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-center gap-2 text-sm">
                        <Clock className="h-4 w-4" />
                        <span>Ważny przez: {formatTime(timeLeft)}</span>
                      </div>
                      <Badge variant="secondary" className="bg-success-light text-success">
                        Kod aktywny
                      </Badge>
                    </div>

                    <Button
                      variant="outline"
                      onClick={generateBlikCode}
                      className="w-full"
                    >
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Generuj nowy kod
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </CardContent>
          </Card>
        </motion.div>

        {/* Payment Confirmation */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="banking-card">
            <CardHeader>
              <CardTitle>Potwierdź płatność</CardTitle>
              <CardDescription>
                Wprowadź kwotę i PIN do autoryzacji
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <AnimatePresence mode="wait">
                {!showConfirmation ? (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    <div className="space-y-2">
                      <Label htmlFor="amount">Kwota do zapłaty</Label>
                      <Input
                        id="amount"
                        type="number"
                        placeholder="0.00"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="text-lg font-semibold"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="pin">PIN BLIK</Label>
                      <Input
                        id="pin"
                        type="password"
                        placeholder="••••"
                        maxLength={4}
                        value={pin}
                        onChange={(e) => setPin(e.target.value)}
                        className="text-center font-mono text-lg tracking-widest"
                      />
                    </div>

                    <Button
                      onClick={handleConfirmPayment}
                      className="w-full btn-success"
                      disabled={!isActive || !amount || !pin}
                    >
                      Potwierdź płatność
                    </Button>

                    {!isActive && (
                      <p className="text-xs text-muted-foreground text-center">
                        Wygeneruj kod BLIK, aby móc dokonać płatności
                      </p>
                    )}
                  </motion.div>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="text-center space-y-4"
                  >
                    <div className="w-16 h-16 mx-auto rounded-full bg-success flex items-center justify-center">
                      <Check className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-success">Płatność zakończona</h3>
                      <p className="text-sm text-muted-foreground">
                        Transakcja została pomyślnie zrealizowana
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* BLIK History */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card className="banking-card">
          <CardHeader>
            <CardTitle>Historia BLIK</CardTitle>
            <CardDescription>Ostatnie transakcje BLIK</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { date: "Dzisiaj, 14:32", merchant: "Żabka", amount: 12.50, status: "completed" },
                { date: "Wczoraj, 19:15", merchant: "Stacja Orlen", amount: 78.20, status: "completed" },
                { date: "2 dni temu", merchant: "McDonald's", amount: 24.90, status: "completed" },
              ].map((transaction, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-success-light flex items-center justify-center">
                      <Smartphone className="h-4 w-4 text-success" />
                    </div>
                    <div>
                      <p className="font-medium">{transaction.merchant}</p>
                      <p className="text-sm text-muted-foreground">{transaction.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">
                      -{new Intl.NumberFormat('pl-PL', {
                        style: 'currency',
                        currency: 'PLN'
                      }).format(transaction.amount)}
                    </p>
                    <Badge variant="secondary" className="text-xs">
                      Zrealizowana
                    </Badge>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}