import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Building2, User, CreditCard, Clock, CheckCircle, XCircle, ArrowRight, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";

const mockAccounts = [
  { id: "acc1", name: "Konto główne", balance: 12485.67, iban: "PL61109010140000071219812874" },
  { id: "acc2", name: "Konto oszczędnościowe", balance: 8750.00, iban: "PL27114020040000300201355387" },
];

const recentTransfers = [
  {
    id: 1,
    recipient: "Jan Nowak",
    iban: "PL**...5432",
    amount: 500.00,
    title: "Zwrot za wakacje",
    status: "completed",
    date: "2024-12-15",
    type: "standard"
  },
  {
    id: 2,
    recipient: "Allegro",
    iban: "PL**...1234",
    amount: 129.99,
    title: "Zakupy online",
    status: "pending",
    date: "2024-12-14",
    type: "express"
  },
  {
    id: 3,
    recipient: "Anna Kowalska",
    iban: "PL**...9876",
    amount: 1200.00,
    title: "Czynsz grudzień",
    status: "completed",
    date: "2024-12-13",
    type: "scheduled"
  }
];

export function TransferModule() {
  const [activeTab, setActiveTab] = useState("new");
  const [transferData, setTransferData] = useState({
    fromAccount: "",
    toIban: "",
    amount: "",
    title: "",
    type: "standard"
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const handleTransfer = async () => {
    if (!transferData.fromAccount || !transferData.toIban || !transferData.amount) {
      toast({
        title: "Błąd walidacji",
        description: "Wypełnij wszystkie wymagane pola",
        variant: "destructive"
      });
      return;
    }

    setIsProcessing(true);
    
    // Simulate transfer processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsProcessing(false);
    toast({
      title: "Przelew wysłany",
      description: `Przelew na kwotę ${parseFloat(transferData.amount).toFixed(2)} PLN został zrealizowany`,
    });

    // Reset form
    setTransferData({
      fromAccount: "",
      toIban: "",
      amount: "",
      title: "",
      type: "standard"
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-success text-success-foreground">Zrealizowany</Badge>;
      case "pending":
        return <Badge variant="secondary">W toku</Badge>;
      case "failed":
        return <Badge variant="destructive">Odrzucony</Badge>;
      default:
        return <Badge variant="outline">Nieznany</Badge>;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "express":
        return <ArrowRight className="h-4 w-4 text-warning" />;
      case "scheduled":
        return <Clock className="h-4 w-4 text-primary" />;
      default:
        return <Send className="h-4 w-4 text-muted-foreground" />;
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
          <Send className="h-6 w-6 text-primary" />
          Przelewy
        </h1>
        <p className="text-muted-foreground">
          Wysyłaj pieniądze szybko i bezpiecznie
        </p>
      </motion.div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="new">Nowy przelew</TabsTrigger>
          <TabsTrigger value="history">Historia</TabsTrigger>
          <TabsTrigger value="scheduled">Zaplanowane</TabsTrigger>
        </TabsList>

        <TabsContent value="new" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="banking-card">
              <CardHeader>
                <CardTitle>Nowy przelew</CardTitle>
                <CardDescription>
                  Wypełnij dane odbiorcy i kwotę przelewu
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="fromAccount">Z rachunku</Label>
                    <Select 
                      value={transferData.fromAccount} 
                      onValueChange={(value) => setTransferData(prev => ({ ...prev, fromAccount: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Wybierz rachunek" />
                      </SelectTrigger>
                      <SelectContent>
                        {mockAccounts.map((account) => (
                          <SelectItem key={account.id} value={account.id}>
                            <div className="flex items-center justify-between w-full">
                              <span>{account.name}</span>
                              <span className="text-sm text-muted-foreground ml-2">
                                {new Intl.NumberFormat('pl-PL', {
                                  style: 'currency',
                                  currency: 'PLN'
                                }).format(account.balance)}
                              </span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="transferType">Typ przelewu</Label>
                    <Select 
                      value={transferData.type} 
                      onValueChange={(value) => setTransferData(prev => ({ ...prev, type: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="standard">
                          <div className="flex items-center gap-2">
                            <Send className="h-4 w-4" />
                            <div>
                              <div>Standardowy</div>
                              <div className="text-xs text-muted-foreground">Bezpłatny, 1-2 dni robocze</div>
                            </div>
                          </div>
                        </SelectItem>
                        <SelectItem value="express">
                          <div className="flex items-center gap-2">
                            <ArrowRight className="h-4 w-4 text-warning" />
                            <div>
                              <div>Natychmiastowy</div>
                              <div className="text-xs text-muted-foreground">5 PLN, od razu</div>
                            </div>
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="toIban">Numer rachunku odbiorcy (IBAN)</Label>
                  <Input
                    id="toIban"
                    placeholder="PL61 1090 1014 0000 0712 1981 2874"
                    value={transferData.toIban}
                    onChange={(e) => setTransferData(prev => ({ ...prev, toIban: e.target.value }))}
                    className="font-mono"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="amount">Kwota</Label>
                  <div className="relative">
                    <Input
                      id="amount"
                      type="number"
                      placeholder="0.00"
                      value={transferData.amount}
                      onChange={(e) => setTransferData(prev => ({ ...prev, amount: e.target.value }))}
                      className="text-lg font-semibold pr-12"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                      PLN
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="title">Tytuł przelewu</Label>
                  <Textarea
                    id="title"
                    placeholder="Wpisz tytuł przelewu..."
                    value={transferData.title}
                    onChange={(e) => setTransferData(prev => ({ ...prev, title: e.target.value }))}
                    rows={3}
                  />
                </div>

                <div className="flex gap-3">
                  <Button 
                    onClick={handleTransfer}
                    disabled={isProcessing}
                    className="flex-1 btn-primary"
                  >
                    {isProcessing ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                      />
                    ) : (
                      <Send className="h-4 w-4 mr-2" />
                    )}
                    {isProcessing ? "Przetwarzanie..." : "Wyślij przelew"}
                  </Button>
                  <Button variant="outline">
                    Zapisz jako szablon
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        <TabsContent value="history" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="banking-card">
              <CardHeader>
                <CardTitle>Historia przelewów</CardTitle>
                <CardDescription>
                  Ostatnie przelewy wykonane z Twoich rachunków
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentTransfers.map((transfer, index) => (
                    <motion.div
                      key={transfer.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * index }}
                      className="flex items-center justify-between p-4 rounded-lg border hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                          {getTypeIcon(transfer.type)}
                        </div>
                        <div>
                          <p className="font-medium">{transfer.recipient}</p>
                          <p className="text-sm text-muted-foreground">{transfer.title}</p>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <span>{transfer.date}</span>
                            <span>•</span>
                            <span>{transfer.iban}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right space-y-1">
                        <p className="font-semibold">
                          -{new Intl.NumberFormat('pl-PL', {
                            style: 'currency',
                            currency: 'PLN'
                          }).format(transfer.amount)}
                        </p>
                        {getStatusBadge(transfer.status)}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        <TabsContent value="scheduled" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="banking-card">
              <CardHeader>
                <CardTitle>Zaplanowane przelewy</CardTitle>
                <CardDescription>
                  Przelewy cykliczne i zaplanowane na przyszłość
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Clock className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Brak zaplanowanych przelewów</h3>
                  <p className="text-muted-foreground mb-4">
                    Ustaw przelewy cykliczne, aby automatyzować swoje płatności
                  </p>
                  <Button variant="outline">
                    <Plus className="h-4 w-4 mr-2" />
                    Dodaj przelew cykliczny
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