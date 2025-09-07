import { useState } from "react";
import { BankingHeader } from "@/components/banking/BankingHeader";
import { Sidebar } from "@/components/banking/Sidebar";
import { Dashboard } from "@/components/banking/Dashboard";
import { BlikCode } from "@/components/banking/BlikCode";
import { CardManager } from "@/components/banking/CardManager";
import { TransferModule } from "@/components/banking/TransferModule";
import { AccountsModule } from "@/components/banking/AccountsModule";
import { DepositsModule } from "@/components/banking/DepositsModule";
import { SettingsModule } from "@/components/banking/SettingsModule";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const Index = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark' | 'system'>('system');

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <Dashboard />;
      case "blik":
        return <BlikCode />;
      case "cards":
        return <CardManager />;
      case "transfers":
        return <TransferModule />;
      case "accounts":
        return <AccountsModule />;
      case "deposits":
        return <DepositsModule />;
      case "analytics":
        return (
          <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Analizy finansowe</h1>
            <p className="text-muted-foreground">Szczegółowe raporty i statystyki w budowie...</p>
          </div>
        );
      case "investments":
        return (
          <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Inwestycje ESG</h1>
            <p className="text-muted-foreground">Zrównoważone inwestycje w budowie...</p>
          </div>
        );
      case "notifications":
        return (
          <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Centrum powiadomień</h1>
            <p className="text-muted-foreground">Lista powiadomień w budowie...</p>
          </div>
        );
      case "settings":
        return <SettingsModule onThemeChange={setTheme} />;
      case "help":
        return (
          <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Centrum pomocy</h1>
            <p className="text-muted-foreground">Baza wiedzy i wsparcie klienta w budowie...</p>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  if (showAuth) {
    return (
      <div className="min-h-screen bg-gradient-hero flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md space-y-6"
        >
          <div className="text-center text-white space-y-2">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-white/20 flex items-center justify-center">
              <span className="text-2xl font-bold">PEF</span>
            </div>
            <h1 className="text-2xl font-bold">Poręba Environment Finance</h1>
            <p className="text-white/80">Bankowość przyszłości</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-premium space-y-4">
            <div className="text-center space-y-2">
              <h2 className="text-xl font-semibold">Zaloguj się</h2>
              <p className="text-muted-foreground text-sm">
                Użyj danych demonstracyjnych lub skonfiguruj Supabase
              </p>
            </div>

            <Button 
              onClick={() => setShowAuth(false)}
              className="w-full btn-primary"
            >
              Wejdź do demo
            </Button>

            <div className="text-center">
              <p className="text-xs text-muted-foreground">
                Dla pełnej funkcjonalności (logowanie, baza danych, backend) 
                skonfiguruj integrację z Supabase
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="h-screen overflow-hidden bg-background">
      <BankingHeader onMenuClick={() => setSidebarCollapsed(!sidebarCollapsed)} />
      
      <div className="flex h-[calc(100vh-4rem)]">
        <Sidebar
          activeTab={activeTab}
          onTabChange={setActiveTab}
          isCollapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        />
        
        <main className="flex-1 overflow-auto">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="h-full"
          >
            {renderContent()}
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default Index;
