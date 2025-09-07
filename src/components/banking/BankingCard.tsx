import { useState } from "react";
import { motion } from "framer-motion";
import { CreditCard, Eye, EyeOff, Copy, MoreVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

interface BankingCardProps {
  id: string;
  type: 'debit' | 'credit' | 'premium';
  title: string;
  subtitle: string;
  panMasked: string;
  holderName: string;
  expires: string;
  brand: string;
  bgGradient?: string;
  balance?: number;
  creditLimit?: number;
  isSelected?: boolean;
  onSelect?: (id: string) => void;
  onFlip?: (id: string) => void;
  isFlipped?: boolean;
}

export function BankingCard({
  id,
  type,
  title,
  subtitle,
  panMasked,
  holderName,
  expires,
  brand,
  bgGradient,
  balance,
  creditLimit,
  isSelected = false,
  onSelect,
  onFlip,
  isFlipped = false
}: BankingCardProps) {
  const { toast } = useToast();
  const [showFullNumber, setShowFullNumber] = useState(false);

  const getCardGradient = () => {
    if (bgGradient) return bgGradient;
    switch (type) {
      case 'credit': return 'bg-gradient-card-credit';
      case 'premium': return 'bg-gradient-premium';
      default: return 'bg-gradient-card-debit';
    }
  };

  const handleCopyCard = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(panMasked.replace(/\s/g, ''));
    toast({
      title: "Numer karty skopiowany",
      description: "Numer karty został skopiowany do schowka",
    });
  };

  const toggleFlip = (e: React.MouseEvent) => {
    e.stopPropagation();
    onFlip?.(id);
  };

  return (
    <motion.button
      className={`relative w-full max-w-sm h-56 cursor-pointer ${
        isSelected ? 'ring-2 ring-success ring-offset-2' : ''
      }`}
      onClick={() => onSelect?.(id)}
      onDoubleClick={() => onFlip?.(id)}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      style={{ perspective: '1000px' }}
    >
      <motion.div
        className="relative w-full h-full"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6 }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* CARD FRONT */}
        <motion.div
          className={`absolute inset-0 w-full h-full rounded-xl overflow-hidden p-6 text-white flex flex-col justify-between shadow-premium ${getCardGradient()}`}
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="flex justify-between items-start">
            <div className="flex flex-col">
              <span className="text-sm opacity-90 font-medium">{title}</span>
              <span className="text-xs opacity-70">{subtitle}</span>
              {balance !== undefined && (
                <span className="text-lg font-bold mt-1">
                  {new Intl.NumberFormat('pl-PL', {
                    style: 'currency',
                    currency: 'PLN'
                  }).format(balance)}
                </span>
              )}
            </div>

            <div className="flex flex-col items-end gap-2">
              <div className="w-12 h-8 rounded-md bg-white/20 border border-white/30 flex items-center justify-center">
                <CreditCard className="h-4 w-4" />
              </div>
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-6 w-6 text-white hover:bg-white/20"
                onClick={toggleFlip}
              >
                <MoreVertical className="h-3 w-3" />
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="text-xl tracking-widest font-mono">
                {showFullNumber ? panMasked : panMasked}
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6 text-white hover:bg-white/20"
                onClick={handleCopyCard}
              >
                <Copy className="h-3 w-3" />
              </Button>
            </div>

            <div className="flex justify-between items-end">
              <div>
                <div className="text-xs uppercase opacity-70 mb-1">Card Holder</div>
                <div className="font-medium text-sm">{holderName}</div>
              </div>
              <div className="text-right">
                <div className="text-xs uppercase opacity-70 mb-1">Expires</div>
                <div className="font-medium text-sm">{expires}</div>
              </div>
            </div>
          </div>

          <div className="flex justify-between items-end">
            <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
              {type.toUpperCase()}
            </Badge>
            <div className="text-sm font-semibold opacity-90">{brand}</div>
          </div>
        </motion.div>

        {/* CARD BACK */}
        <motion.div
          className="absolute inset-0 w-full h-full rounded-xl p-6 bg-gray-100 flex flex-col justify-between text-gray-900"
          style={{ 
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)'
          }}
        >
          <div className="h-12 bg-black/90 rounded-sm -mx-6 mb-4" />

          <div className="space-y-4 flex-1">
            <div className="bg-gray-300 h-10 rounded-md flex items-center justify-end px-3">
              <span className="font-mono text-sm">***</span>
            </div>
            
            <div className="text-xs text-gray-600 space-y-1">
              <p>CVC: <span className="font-mono">***</span></p>
              <p>W przypadku problemów skontaktuj się z nami:</p>
              <p className="font-medium">+48 800 123 456</p>
            </div>

            {creditLimit && (
              <div className="space-y-2">
                <p className="text-xs font-medium">Limit kredytowy:</p>
                <p className="text-lg font-bold text-cardType-credit">
                  {new Intl.NumberFormat('pl-PL', {
                    style: 'currency',
                    currency: 'PLN'
                  }).format(creditLimit)}
                </p>
              </div>
            )}
          </div>

          <div className="flex justify-between items-center text-xs text-gray-500">
            <div>PEF Bank</div>
            <button
              onClick={toggleFlip}
              className="text-sm underline hover:text-gray-700"
            >
              Zamknij
            </button>
          </div>
        </motion.div>
      </motion.div>

      {/* Selection Badge */}
      <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2">
        <Badge 
          className={`px-3 py-1 rounded-full text-sm font-medium transition-all ${
            isSelected 
              ? 'bg-success text-success-foreground shadow-md' 
              : 'bg-background text-foreground border border-border hover:bg-accent'
          }`}
        >
          {isSelected ? 'Wybrana' : 'Wybierz'}
        </Badge>
      </div>
    </motion.button>
  );
}