import { useState } from "react";
import { motion } from "framer-motion";
import { 
  TrendingUp, 
  TrendingDown, 
  ArrowUpRight, 
  ArrowDownLeft, 
  CreditCard, 
  PiggyBank,
  Smartphone,
  Send,
  Plus,
  Eye,
  EyeOff
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const quickActions = [
  { icon: Send, label: "Przelew", color: "bg-blue-500", action: "transfer" },
  { icon: Smartphone, label: "BLIK", color: "bg-green-500", action: "blik" },
  { icon: CreditCard, label: "Karty", color: "bg-purple-500", action: "cards" },
  { icon: PiggyBank, label: "Lokaty", color: "bg-orange-500", action: "deposits" },
];

const recentTransactions = [
  {
    id: 1,
    type: "outgoing",
    title: "Allegro",
    description: "Zakupy online",
    amount: -129.99,
    date: "Dzisiaj, 14:32",
    status: "completed"
  },
  {
    id: 2,
    type: "incoming",
    title: "Wynagrodzenie",
    description: "ABC Corporation",
    amount: 5500.00,
    date: "Wczoraj, 09:15",
    status: "completed"
  },
  {
    id: 3,
    type: "outgoing",
    title: "Przelew",
    description: "Czynsz",
    amount: -1200.00,
    date: "2 dni temu",
    status: "completed"
  },
  {
    id: 4,
    type: "incoming",
    title: "BLIK",
    description: "Zwrot za zakupy",
    amount: 45.50,
    date: "3 dni temu",
    status: "completed"
  }
];

const accounts = [
  {
    id: "checking",
    name: "Konto główne",
    type: "checking",
    balance: 12485.67,
    currency: "PLN",
    iban: "PL**...1234"
  },
  {
    id: "savings",
    name: "Konto oszczędnościowe",
    type: "savings", 
    balance: 8750.00,
    currency: "PLN",
    iban: "PL**...5678"
  }
];

export function Dashboard() {
  const [showBalances, setShowBalances] = useState(true);
  
  const totalBalance = accounts.reduce((sum, account) => sum + account.balance, 0);
  const monthlyIncome = 5500.00;
  const monthlyExpenses = 3245.50;
  const monthlyProgress = (monthlyExpenses / monthlyIncome) * 100;

  return (
    <div className="space-y-6 p-6">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-2"
      >
        <h1 className="text-2xl font-bold">Witaj w PEF Bank</h1>
        <p className="text-muted-foreground">
          Zarządzaj swoimi finansami w sposób przyjazny dla środowiska
        </p>
      </motion.div>

      {/* Balance Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="banking-card bg-gradient-hero text-white">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-white">Całkowite saldo</CardTitle>
              <CardDescription className="text-white/70">
                Wszystkie rachunki
              </CardDescription>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowBalances(!showBalances)}
              className="text-white hover:bg-white/20"
            >
              {showBalances ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </Button>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold mb-2">
              {showBalances 
                ? new Intl.NumberFormat('pl-PL', {
                    style: 'currency',
                    currency: 'PLN'
                  }).format(totalBalance)
                : "••••••••"
              }
            </div>
            <div className="flex items-center gap-2 text-sm text-white/80">
              <TrendingUp className="h-4 w-4" />
              <span>+2.5% od ostatniego miesiąca</span>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="space-y-4"
      >
        <h2 className="text-lg font-semibold">Szybkie działania</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickActions.map((action, index) => (
            <motion.div
              key={action.action}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 * index }}
            >
              <Button
                variant="outline"
                className="h-20 w-full flex flex-col gap-2 hover:scale-105 transition-transform"
              >
                <div className={`w-8 h-8 rounded-lg ${action.color} flex items-center justify-center`}>
                  <action.icon className="h-4 w-4 text-white" />
                </div>
                <span className="text-sm">{action.label}</span>
              </Button>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Accounts Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="space-y-4"
      >
        <h2 className="text-lg font-semibold">Twoje rachunki</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {accounts.map((account) => (
            <Card key={account.id} className="banking-card">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{account.name}</CardTitle>
                <Badge 
                  variant="secondary" 
                  className={`${
                    account.type === 'checking' ? 'account-checking' : 'account-savings'
                  }`}
                >
                  {account.type === 'checking' ? 'Główne' : 'Oszczędności'}
                </Badge>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {showBalances 
                    ? new Intl.NumberFormat('pl-PL', {
                        style: 'currency',
                        currency: account.currency
                      }).format(account.balance)
                    : "••••••••"
                  }
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {account.iban}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </motion.div>

      {/* Monthly Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card className="banking-card">
          <CardHeader>
            <CardTitle>Podsumowanie miesiąca</CardTitle>
            <CardDescription>Grudzień 2024</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <ArrowDownLeft className="h-4 w-4 text-success" />
                  Przychody
                </p>
                <p className="text-lg font-semibold text-success">
                  {new Intl.NumberFormat('pl-PL', {
                    style: 'currency',
                    currency: 'PLN'
                  }).format(monthlyIncome)}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <ArrowUpRight className="h-4 w-4 text-destructive" />
                  Wydatki
                </p>
                <p className="text-lg font-semibold text-destructive">
                  {new Intl.NumberFormat('pl-PL', {
                    style: 'currency',
                    currency: 'PLN'
                  }).format(monthlyExpenses)}
                </p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Budżet wykorzystany</span>
                <span>{monthlyProgress.toFixed(1)}%</span>
              </div>
              <Progress value={monthlyProgress} className="h-2" />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Recent Transactions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="space-y-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Ostatnie transakcje</h2>
          <Button variant="outline" size="sm">
            Zobacz wszystkie
          </Button>
        </div>
        <Card className="banking-card">
          <CardContent className="p-0">
            <div className="divide-y">
              {recentTransactions.map((transaction, index) => (
                <motion.div
                  key={transaction.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="p-4 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        transaction.type === 'incoming' 
                          ? 'bg-success-light text-success' 
                          : 'bg-destructive/10 text-destructive'
                      }`}>
                        {transaction.type === 'incoming' 
                          ? <ArrowDownLeft className="h-4 w-4" />
                          : <ArrowUpRight className="h-4 w-4" />
                        }
                      </div>
                      <div>
                        <p className="font-medium">{transaction.title}</p>
                        <p className="text-sm text-muted-foreground">
                          {transaction.description}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {transaction.date}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`font-semibold ${
                        transaction.amount > 0 ? 'text-success' : 'text-foreground'
                      }`}>
                        {transaction.amount > 0 ? '+' : ''}
                        {new Intl.NumberFormat('pl-PL', {
                          style: 'currency',
                          currency: 'PLN'
                        }).format(Math.abs(transaction.amount))}
                      </p>
                      <Badge 
                        variant="secondary" 
                        className="text-xs"
                      >
                        {transaction.status === 'completed' ? 'Zrealizowana' : 'W toku'}
                      </Badge>
                    </div>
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