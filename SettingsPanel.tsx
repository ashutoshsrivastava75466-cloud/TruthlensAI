import { motion, AnimatePresence } from "framer-motion";
import { X, Languages, Sliders, Bell, Layout } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { NEWS_CATEGORIES, type UserPreferences } from "@shared/schema";

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  preferences: UserPreferences;
  onUpdate: (preferences: Partial<UserPreferences>) => void;
}

export function SettingsPanel({ isOpen, onClose, preferences, onUpdate }: SettingsPanelProps) {
  const toggleCategory = (category: string) => {
    const categories = preferences.categories || [];
    const newCategories = categories.includes(category)
      ? categories.filter((c) => c !== category)
      : [...categories, category];
    onUpdate({ categories: newCategories });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40"
            onClick={onClose}
            data-testid="settings-backdrop"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 w-full sm:w-96 z-50 bg-background border-l shadow-xl overflow-y-auto"
            data-testid="panel-settings"
          >
            <div className="p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-foreground">Settings</h2>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={onClose}
                  data-testid="button-close-settings"
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              <Separator />

              <section className="space-y-4">
                <div className="flex items-center gap-2">
                  <Layout className="w-4 h-4 text-primary" />
                  <h3 className="font-semibold text-foreground">News Categories</h3>
                </div>
                <div className="space-y-3">
                  {NEWS_CATEGORIES.map((category) => {
                    const isSelected = preferences.categories?.includes(category) ?? false;
                    return (
                      <div key={category} className="flex items-center justify-between">
                        <Label htmlFor={`category-${category}`} className="capitalize text-sm cursor-pointer">
                          {category}
                        </Label>
                        <Switch
                          id={`category-${category}`}
                          checked={isSelected}
                          onCheckedChange={() => toggleCategory(category)}
                          data-testid={`switch-category-${category}`}
                        />
                      </div>
                    );
                  })}
                </div>
              </section>

              <Separator />

              <section className="space-y-4">
                <div className="flex items-center gap-2">
                  <Languages className="w-4 h-4 text-primary" />
                  <h3 className="font-semibold text-foreground">Language</h3>
                </div>
                <Select
                  value={preferences.language || "en"}
                  onValueChange={(value) => onUpdate({ language: value })}
                >
                  <SelectTrigger data-testid="select-language">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="es">Español</SelectItem>
                    <SelectItem value="fr">Français</SelectItem>
                    <SelectItem value="de">Deutsch</SelectItem>
                    <SelectItem value="it">Italiano</SelectItem>
                    <SelectItem value="pt">Português</SelectItem>
                  </SelectContent>
                </Select>
              </section>

              <Separator />

              <section className="space-y-4">
                <div className="flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-primary" />
                  <h3 className="font-semibold text-foreground">Bias Balance</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Left</span>
                    <span>Center</span>
                    <span>Right</span>
                  </div>
                  <Slider
                    value={[preferences.biasBalance || 50]}
                    onValueChange={([value]) => onUpdate({ biasBalance: value })}
                    max={100}
                    step={1}
                    className="w-full"
                    data-testid="slider-bias"
                  />
                  <p className="text-xs text-center text-muted-foreground">
                    {Math.round(preferences.biasBalance || 50)}% balanced
                  </p>
                </div>
              </section>

              <Separator />

              <section className="space-y-4">
                <div className="flex items-center gap-2">
                  <Bell className="w-4 h-4 text-primary" />
                  <h3 className="font-semibold text-foreground">Notifications</h3>
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="notifications" className="text-sm">Enable notifications</Label>
                  <Switch
                    id="notifications"
                    checked={preferences.enableNotifications === 1}
                    onCheckedChange={(checked) => onUpdate({ enableNotifications: checked ? 1 : 0 })}
                    data-testid="switch-notifications"
                  />
                </div>
              </section>

              <Separator />

              <section className="space-y-4">
                <div className="flex items-center gap-2">
                  <Layout className="w-4 h-4 text-primary" />
                  <h3 className="font-semibold text-foreground">Display</h3>
                </div>
                <Select
                  value={preferences.viewDensity || "comfortable"}
                  onValueChange={(value) => onUpdate({ viewDensity: value })}
                >
                  <SelectTrigger data-testid="select-density">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="compact">Compact</SelectItem>
                    <SelectItem value="comfortable">Comfortable</SelectItem>
                  </SelectContent>
                </Select>
              </section>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
