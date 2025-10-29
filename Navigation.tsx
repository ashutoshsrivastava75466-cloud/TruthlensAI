import { Home, Search, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

interface NavigationProps {
  onSearchClick: () => void;
  onSettingsClick: () => void;
}

export function Navigation({ onSearchClick, onSettingsClick }: NavigationProps) {
  const [location, setLocation] = useLocation();

  return (
    <header className="sticky top-0 z-30 bg-background/95 backdrop-blur-sm border-b h-16" data-testid="nav-header">
      <div className="max-w-4xl mx-auto h-full flex items-center justify-between px-4">
        <Button
          size="icon"
          variant={location === "/" ? "default" : "ghost"}
          onClick={() => setLocation("/")}
          data-testid="button-home"
        >
          <Home className="w-5 h-5" />
        </Button>

        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-truth-high" />
          <div className="w-2 h-2 rounded-full bg-truth-medium" />
          <div className="w-2 h-2 rounded-full bg-truth-low" />
          <h1 className="text-lg font-bold text-foreground ml-2">Truth Lens</h1>
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="icon"
            variant="ghost"
            onClick={onSearchClick}
            data-testid="button-search"
          >
            <Search className="w-5 h-5" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            onClick={onSettingsClick}
            data-testid="button-settings"
          >
            <Settings className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}
