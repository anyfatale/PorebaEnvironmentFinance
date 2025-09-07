import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Home, 
  CreditCard, 
  Send, 
  Smartphone, 
  PiggyBank, 
  TrendingUp,
  BarChart3,
  Bell,
  Settings,
  HelpCircle,
  LogOut,
  ChevronLeft,
  Building2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

const navigation = [
  { id: "dashboard", label: "Dashboard", icon: Home },
  { id: "accounts", label: "Rachunki", icon: Building2 },
  { id: "transfers", label: "Przelewy", icon: Send },
  { id: "blik", label: "BLIK", icon: Smartphone },
  { id: "cards", label: "Karty", icon: CreditCard },
  { id: "deposits", label: "Lokaty", icon: PiggyBank },
  { id: "analytics", label: "Analizy", icon: BarChart3 },
  { id: "investments", label: "Inwestycje", icon: TrendingUp },
];

const bottomNavigation = [
  { id: "notifications", label: "Powiadomienia", icon: Bell },
  { id: "settings", label: "Ustawienia", icon: Settings },
  { id: "help", label: "Pomoc", icon: HelpCircle },
];

export function Sidebar({ 
  activeTab, 
  onTabChange, 
  isCollapsed = false, 
  onToggleCollapse 
}: SidebarProps) {
  return (
    <motion.aside
      initial={false}
      animate={{
        width: isCollapsed ? 80 : 280
      }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="relative flex flex-col h-full bg-card border-r border-border"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b">
        <motion.div
          initial={false}
          animate={{
            opacity: isCollapsed ? 0 : 1,
            scale: isCollapsed ? 0.8 : 1
          }}
          transition={{ duration: 0.2 }}
          className="flex items-center gap-2"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
            <span className="text-white font-bold text-sm">PEF</span>
          </div>
          {!isCollapsed && (
            <div>
              <h1 className="text-sm font-semibold">PEF Bank</h1>
              <p className="text-xs text-muted-foreground">Environment Finance</p>
            </div>
          )}
        </motion.div>

        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleCollapse}
          className="h-8 w-8"
        >
          <motion.div
            animate={{ rotate: isCollapsed ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ChevronLeft className="h-4 w-4" />
          </motion.div>
        </Button>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navigation.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Button
              variant={activeTab === item.id ? "default" : "ghost"}
              className={cn(
                "w-full justify-start gap-3 h-10",
                isCollapsed && "justify-center",
                activeTab === item.id && "bg-primary text-primary-foreground shadow-sm"
              )}
              onClick={() => onTabChange(item.id)}
            >
              <item.icon className="h-4 w-4 flex-shrink-0" />
              <motion.span
                initial={false}
                animate={{
                  opacity: isCollapsed ? 0 : 1,
                  width: isCollapsed ? 0 : "auto"
                }}
                transition={{ duration: 0.2 }}
                className="truncate"
              >
                {!isCollapsed && item.label}
              </motion.span>
            </Button>
          </motion.div>
        ))}
      </nav>

      {/* Bottom Navigation */}
      <div className="border-t px-3 py-4 space-y-1">
        {bottomNavigation.map((item) => (
          <Button
            key={item.id}
            variant="ghost"
            className={cn(
              "w-full justify-start gap-3 h-10",
              isCollapsed && "justify-center"
            )}
            onClick={() => onTabChange(item.id)}
          >
            <item.icon className="h-4 w-4 flex-shrink-0" />
            <motion.span
              initial={false}
              animate={{
                opacity: isCollapsed ? 0 : 1,
                width: isCollapsed ? 0 : "auto"
              }}
              transition={{ duration: 0.2 }}
              className="truncate"
            >
              {!isCollapsed && item.label}
            </motion.span>
          </Button>
        ))}

        <Button
          variant="ghost"
          className={cn(
            "w-full justify-start gap-3 h-10 text-destructive hover:text-destructive hover:bg-destructive/10",
            isCollapsed && "justify-center"
          )}
        >
          <LogOut className="h-4 w-4 flex-shrink-0" />
          <motion.span
            initial={false}
            animate={{
              opacity: isCollapsed ? 0 : 1,
              width: isCollapsed ? 0 : "auto"
            }}
            transition={{ duration: 0.2 }}
            className="truncate"
          >
            {!isCollapsed && "Wyloguj"}
          </motion.span>
        </Button>
      </div>
    </motion.aside>
  );
}