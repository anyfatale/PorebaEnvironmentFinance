import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Lock, Unlock, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BankingCard } from "./BankingCard";

const mockCards = [
  {
    id: "card-1",
    type: "debit" as const,
    title: "Karta debetowa",
    subtitle: "Konto główne",
    panMasked: "4532 **** **** 1234",
    holderName: "Jan Kowalski",
    expires: "12/27",
    brand: "Mastercard",
    balance: 12485.67,
    isActive: true
  },
  {
    id: "card-2", 
    type: "credit" as const,
    title: "Karta kredytowa",
    subtitle: "PEF Platinum",
    panMasked: "5555 **** **** 5678",
    holderName: "Jan Kowalski", 
    expires: "08/26",
    brand: "Visa",
    creditLimit: 15000.00,
    balance: -2450.00,
    isActive: true
  },
  {
    id: "card-3",
    type: "premium" as const,
    title: "Karta premium",
    subtitle: "PEF Black",
    panMasked: "3782 **** **** 9012",
    holderName: "Jan Kowalski",
    expires: "03/28", 
    brand: "Amex",
    creditLimit: 50000.00,
    balance: -8750.00,
    isActive: false
  }
];

export function CardManager() {
  const [selectedCard, setSelectedCard] = useState<string>(mockCards[0].id);
  const [flippedCards, setFlippedCards] = useState<Set<string>>(new Set());

  const handleCardSelect = (cardId: string) => {
    setSelectedCard(cardId);
  };

  const handleCardFlip = (cardId: string) => {
    setFlippedCards(prev => {
      const newSet = new Set(prev);
      if (newSet.has(cardId)) {
        newSet.delete(cardId);
      } else {
        newSet.add(cardId);
      }
      return newSet;
    });
  };

  const selectedCardData = mockCards.find(card => card.id === selectedCard);

  return (
    <div className="space-y-6 p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-2"
      >
        <h1 className="text-2xl font-bold">Zarządzanie kartami</h1>
        <p className="text-muted-foreground">
          Twoje karty płatnicze i ustawienia
        </p>
      </motion.div>

      {/* Card Selector */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="space-y-4"
      >
        <h2 className="text-lg font-semibold">Wybierz kartę</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {mockCards.map((card, index) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 * index }}
            >
              <BankingCard
                {...card}
                isSelected={selectedCard === card.id}
                isFlipped={flippedCards.has(card.id)}
                onSelect={handleCardSelect}
                onFlip={handleCardFlip}
              />
            </motion.div>
          ))}

          {/* Add New Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="relative h-56"
          >
            <Button
              variant="outline"
              className="w-full h-full flex flex-col gap-4 border-dashed border-2 hover:border-primary/50 hover:bg-primary/5 transition-all"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Plus className="h-6 w-6 text-primary" />
              </div>
              <div className="space-y-1">
                <p className="font-medium">Dodaj nową kartę</p>
                <p className="text-sm text-muted-foreground">
                  Złóż wniosek o nową kartę
                </p>
              </div>
            </Button>
          </motion.div>
        </div>
      </motion.div>

      {/* Selected Card Details */}
      {selectedCardData && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid gap-6 md:grid-cols-2"
        >
          {/* Card Controls */}
          <Card className="banking-card">
            <CardHeader>
              <CardTitle>Kontrola karty</CardTitle>
              <CardDescription>
                Zarządzaj ustawieniami wybranej karty
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Status karty</p>
                  <p className="text-sm text-muted-foreground">
                    {selectedCardData.isActive ? "Aktywna" : "Zablokowana"}
                  </p>
                </div>
                <Button
                  variant={selectedCardData.isActive ? "destructive" : "default"}
                  size="sm"
                  className="flex items-center gap-2"
                >
                  {selectedCardData.isActive ? (
                    <>
                      <Lock className="h-4 w-4" />
                      Zablokuj
                    </>
                  ) : (
                    <>
                      <Unlock className="h-4 w-4" />
                      Odblokuj
                    </>
                  )}
                </Button>
              </div>

              <div className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <Settings className="h-4 w-4 mr-2" />
                  Zmień PIN
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Settings className="h-4 w-4 mr-2" />
                  Ustaw limity
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Settings className="h-4 w-4 mr-2" />
                  Aktywuj płatności bezstykowe
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Card Information */}
          <Card className="banking-card">
            <CardHeader>
              <CardTitle>Informacje o karcie</CardTitle>
              <CardDescription>
                Szczegółowe dane wybranej karty
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Typ karty:</span>
                  <Badge variant="secondary">
                    {selectedCardData.type === 'debit' && 'Debetowa'}
                    {selectedCardData.type === 'credit' && 'Kredytowa'}
                    {selectedCardData.type === 'premium' && 'Premium'}
                  </Badge>
                </div>

                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Numer karty:</span>
                  <span className="font-mono text-sm">{selectedCardData.panMasked}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Data ważności:</span>
                  <span className="text-sm">{selectedCardData.expires}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Sieć płatnicza:</span>
                  <span className="text-sm">{selectedCardData.brand}</span>
                </div>

                {selectedCardData.balance !== undefined && (
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">
                      {selectedCardData.type === 'debit' ? 'Saldo:' : 'Zadłużenie:'}
                    </span>
                    <span className={`text-sm font-semibold ${
                      selectedCardData.balance >= 0 ? 'text-success' : 'text-destructive'
                    }`}>
                      {new Intl.NumberFormat('pl-PL', {
                        style: 'currency',
                        currency: 'PLN'
                      }).format(Math.abs(selectedCardData.balance))}
                    </span>
                  </div>
                )}

                {selectedCardData.creditLimit && (
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Limit kredytowy:</span>
                    <span className="text-sm font-semibold">
                      {new Intl.NumberFormat('pl-PL', {
                        style: 'currency',
                        currency: 'PLN'
                      }).format(selectedCardData.creditLimit)}
                    </span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Recent Transactions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card className="banking-card">
          <CardHeader>
            <CardTitle>Ostatnie transakcje kartą</CardTitle>
            <CardDescription>
              Transakcje wykonane wybraną kartą
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { merchant: "Allegro", amount: -129.99, date: "Dzisiaj, 14:32", category: "Zakupy online" },
                { merchant: "Żabka", amount: -12.50, date: "Wczoraj, 19:15", category: "Żywność" },
                { merchant: "Shell", amount: -180.00, date: "2 dni temu", category: "Paliwo" },
                { merchant: "Netflix", amount: -43.99, date: "3 dni temu", category: "Subskrypcje" },
              ].map((transaction, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                >
                  <div>
                    <p className="font-medium">{transaction.merchant}</p>
                    <p className="text-sm text-muted-foreground">{transaction.category}</p>
                    <p className="text-xs text-muted-foreground">{transaction.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-destructive">
                      {new Intl.NumberFormat('pl-PL', {
                        style: 'currency',
                        currency: 'PLN'
                      }).format(Math.abs(transaction.amount))}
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

      <div className="mt-6">
        <p className="text-sm text-muted-foreground">
          Tip: Kliknij dwukrotnie na kartę, aby ją obrócić. Użyj klawiatury do nawigacji i Enter do wyboru.
        </p>
      </div>
    </div>
  );
}