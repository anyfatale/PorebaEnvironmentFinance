import { useState } from "react";
import { motion } from "framer-motion";
import { Building2, Eye, EyeOff, Download, Filter, Search, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const mockAccounts = [
  {
    id: "acc1",
    name: "Konto główne",
    type: "checking",
    balance: 12485.67,
    currency: "PLN",
    iban: "PL61 1090 1014 0000 0712 1981 2874",
    bic: "PKOPPLPW",
    opened: "2023-01-15",
    status: "active"
  },
  {
    id: "acc2", 
    name: "Konto oszczędnościowe",
    type: "savings",
    balance: 8750.00,
    currency: "PLN",
    iban: "PL27 1140 2004 0000 3002 0135 5387",
    bic: "PKOPPLPW",
    opened: "2023-03-20",
    status: "active"
  },
  {
    id: "acc3",
    name: "Konto walutowe EUR",
    type: "foreign",
    balance: 2150.00,
    currency: "EUR",
    iban: "PL83 1090 1014 0000 0712 1981 2999",
    bic: "PKOPPLPW", 
    opened: "2023-06-10",
    status: "active"
  }
];

const mockTransactions = [
  { id: 1, date: "2024-12-15", description: "Allegro", amount: -129.99, balance: 12485.67, category: "Zakupy" },
  { id: 2, date: "2024-12-14", description: "Wynagrodzenie - ABC Corp", amount: 5500.00, balance: 12615.66, category: "Przychody" },
  { id: 3, date: "2024-12-13", description: "Przelew - Anna Kowalska", amount: -1200.00, balance: 7115.66, category: "Przelewy" },
  { id: 4, date: "2024-12-12", description: "BLIK - Żabka", amount: -12.50, balance: 8315.66, category: "Żywność" },
  { id: 5, date: "2024-12-11", description: "Zwrot - Booking.com", amount: 450.00, balance: 8328.16, category: "Zwroty" },
  { id: 6, date: "2024-12-10", description: "Shell - tankowanie", amount: -180.00, balance: 7878.16, category: "Transport" },
  { id: 7, date: "2024-12-09", description: "Netflix - subskrypcja", amount: -43.99, balance: 8058.16, category: "Rozrywka" },
  { id: 8, date: "2024-12-08", description: "Przelew przychodzący", amount: 800.00, balance: 8102.15, category: "Przychody" },
];

export function AccountsModule() {
  const [showBalances, setShowBalances] = useState(true);
  const [selectedAccount, setSelectedAccount] = useState(mockAccounts[0].id);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");

  const selectedAccountData = mockAccounts.find(acc => acc.id === selectedAccount);
  
  const filteredTransactions = mockTransactions.filter(transaction => {
    const matchesSearch = transaction.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === "all" || transaction.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const getAccountTypeLabel = (type: string) => {
    switch (type) {
      case "checking": return "Konto główne";
      case "savings": return "Oszczędnościowe";
      case "foreign": return "Walutowe";
      default: return "Inne";
    }
  };

  const getAccountTypeVariant = (type: string) => {
    switch (type) {
      case "checking": return "default";
      case "savings": return "secondary";
      case "foreign": return "outline";
      default: return "outline";
    }
  };

  return (
    <div className="space-y-6 p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-2"
      >
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Building2 className="h-6 w-6 text-primary" />
          Rachunki bankowe
        </h1>
        <p className="text-muted-foreground">
          Zarządzaj swoimi rachunkami i przeglądaj historię transakcji
        </p>
      </motion.div>

      {/* Accounts Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid gap-4 md:grid-cols-3"
      >
        {mockAccounts.map((account, index) => (
          <motion.div
            key={account.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 * index }}
          >
            <Card 
              className={`banking-card cursor-pointer transition-all ${
                selectedAccount === account.id ? 'ring-2 ring-primary' : ''
              }`}
              onClick={() => setSelectedAccount(account.id)}
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{account.name}</CardTitle>
                <Badge variant={getAccountTypeVariant(account.type)}>
                  {getAccountTypeLabel(account.type)}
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
                <p className="text-xs text-muted-foreground mt-1 font-mono">
                  {account.iban.slice(0, 8)}...{account.iban.slice(-4)}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Account Details */}
      {selectedAccountData && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid gap-6 md:grid-cols-2"
        >
          <Card className="banking-card">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Szczegóły rachunku</CardTitle>
                <CardDescription>{selectedAccountData.name}</CardDescription>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowBalances(!showBalances)}
              >
                {showBalances ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">IBAN:</span>
                  <span className="font-mono text-sm">{selectedAccountData.iban}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">BIC/SWIFT:</span>
                  <span className="font-mono text-sm">{selectedAccountData.bic}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Waluta:</span>
                  <span className="text-sm">{selectedAccountData.currency}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Data otwarcia:</span>
                  <span className="text-sm">
                    {new Date(selectedAccountData.opened).toLocaleDateString('pl-PL')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Status:</span>
                  <Badge variant="secondary" className="bg-success-light text-success">
                    Aktywny
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="banking-card">
            <CardHeader>
              <CardTitle>Działania</CardTitle>
              <CardDescription>Szybkie operacje na rachunku</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <Download className="h-4 w-4 mr-2" />
                Pobierz wyciąg PDF
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Download className="h-4 w-4 mr-2" />
                Eksportuj do CSV
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Plus className="h-4 w-4 mr-2" />
                Zamów kartę płatniczą
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Building2 className="h-4 w-4 mr-2" />
                Ustawienia rachunku
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Transaction History */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card className="banking-card">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Historia transakcji</CardTitle>
                <CardDescription>
                  Ostatnie operacje na rachunku {selectedAccountData?.name}
                </CardDescription>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-1" />
                  Filtruj
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-1" />
                  Eksportuj
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Search and Filter */}
            <div className="flex gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Szukaj transakcji..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Select value={filterCategory} onValueChange={setFilterCategory}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Kategoria" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Wszystkie</SelectItem>
                  <SelectItem value="Zakupy">Zakupy</SelectItem>
                  <SelectItem value="Przychody">Przychody</SelectItem>
                  <SelectItem value="Przelewy">Przelewy</SelectItem>
                  <SelectItem value="Żywność">Żywność</SelectItem>
                  <SelectItem value="Transport">Transport</SelectItem>
                  <SelectItem value="Rozrywka">Rozrywka</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Transactions List */}
            <div className="space-y-2">
              {filteredTransactions.map((transaction, index) => (
                <motion.div
                  key={transaction.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * index }}
                  className="flex items-center justify-between p-3 rounded-lg border hover:bg-muted/50 transition-colors"
                >
                  <div className="space-y-1">
                    <p className="font-medium">{transaction.description}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span>{transaction.date}</span>
                      <Badge variant="outline" className="h-5 text-xs">
                        {transaction.category}
                      </Badge>
                    </div>
                  </div>
                  <div className="text-right space-y-1">
                    <p className={`font-semibold ${
                      transaction.amount > 0 ? 'text-success' : 'text-foreground'
                    }`}>
                      {transaction.amount > 0 ? '+' : ''}
                      {new Intl.NumberFormat('pl-PL', {
                        style: 'currency',
                        currency: selectedAccountData?.currency || 'PLN'
                      }).format(transaction.amount)}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Saldo: {new Intl.NumberFormat('pl-PL', {
                        style: 'currency',
                        currency: selectedAccountData?.currency || 'PLN'
                      }).format(transaction.balance)}
                    </p>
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