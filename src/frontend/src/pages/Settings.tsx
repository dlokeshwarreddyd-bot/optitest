import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { useAppStore } from "@/store/appStore";
import {
  Bell,
  Clock,
  Palette,
  Save,
  Shield,
  SlidersHorizontal,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export function SettingsPage() {
  const { settings, updateSettings } = useAppStore();
  const [localSettings, setLocalSettings] = useState({ ...settings });
  const [notifications, setNotifications] = useState({
    email: true,
    browser: false,
  });
  const [darkMode, setDarkMode] = useState(false);
  const [isDirty, setIsDirty] = useState(false);

  const handleChange = (key: keyof typeof localSettings, value: number) => {
    setLocalSettings((prev) => ({ ...prev, [key]: value }));
    setIsDirty(true);
  };

  const handleSave = () => {
    toast.promise(
      new Promise<void>((resolve) => {
        setTimeout(() => {
          updateSettings(localSettings);
          setIsDirty(false);
          resolve();
        }, 1000);
      }),
      {
        loading: "Saving settings...",
        success: "Settings saved successfully!",
        error: "Failed to save settings.",
      },
    );
  };

  const handleReset = () => {
    setLocalSettings({ ...settings });
    setIsDirty(false);
    toast.info("Settings reset to last saved values.");
  };

  return (
    <div className="max-w-2xl space-y-6">
      {/* Analysis settings */}
      <div className="bg-card rounded-xl border border-border p-6 shadow-card space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
            <SlidersHorizontal className="w-4 h-4 text-primary" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-foreground">
              Analysis Parameters
            </h2>
            <p className="text-xs text-muted-foreground">
              Configure AI detection thresholds
            </p>
          </div>
        </div>

        <Separator />

        <div className="space-y-5">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-sm font-medium text-foreground">
                Sensitivity Level
              </Label>
              <span className="text-sm font-semibold text-primary">
                {Math.round(localSettings.sensitivityLevel * 100)}%
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              Higher sensitivity detects more redundancies but may produce false
              positives.
            </p>
            <Slider
              data-ocid="settings-sensitivity"
              min={0}
              max={1}
              step={0.05}
              value={[localSettings.sensitivityLevel]}
              onValueChange={([v]) => handleChange("sensitivityLevel", v)}
              className="mt-2"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Low (0%)</span>
              <span>High (100%)</span>
            </div>
          </div>

          <Separator />

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-sm font-medium text-foreground">
                Coverage Threshold
              </Label>
              <span className="text-sm font-semibold text-primary">
                {Math.round(localSettings.coverageThreshold * 100)}%
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              Minimum coverage percentage required before optimization is
              applied.
            </p>
            <Slider
              data-ocid="settings-coverage"
              min={0.5}
              max={1}
              step={0.05}
              value={[localSettings.coverageThreshold]}
              onValueChange={([v]) => handleChange("coverageThreshold", v)}
              className="mt-2"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>50%</span>
              <span>100%</span>
            </div>
          </div>

          <Separator />

          <div className="space-y-2">
            <Label className="text-sm font-medium text-foreground">
              Time Budget (minutes)
            </Label>
            <p className="text-xs text-muted-foreground">
              Maximum allowed execution time for the optimized test suite.
            </p>
            <div className="flex items-center gap-3 mt-2">
              <Input
                data-ocid="settings-time-budget"
                type="number"
                min={5}
                max={480}
                value={localSettings.timeBudget}
                onChange={(e) =>
                  handleChange("timeBudget", Number(e.target.value))
                }
                className="w-28"
              />
              <span className="text-sm text-muted-foreground">minutes</span>
            </div>
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-card rounded-xl border border-border p-6 shadow-card space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-secondary/10 flex items-center justify-center">
            <Bell className="w-4 h-4 text-secondary" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-foreground">
              Notifications
            </h2>
            <p className="text-xs text-muted-foreground">
              Manage how you receive alerts
            </p>
          </div>
        </div>

        <Separator />

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">
                Email Notifications
              </p>
              <p className="text-xs text-muted-foreground">
                Receive analysis results via email
              </p>
            </div>
            <Switch
              data-ocid="settings-email-notifications"
              checked={notifications.email}
              onCheckedChange={(v) => {
                setNotifications((p) => ({ ...p, email: v }));
                toast.success(
                  `Email notifications ${v ? "enabled" : "disabled"}`,
                );
              }}
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">
                Browser Notifications
              </p>
              <p className="text-xs text-muted-foreground">
                Real-time alerts in the browser
              </p>
            </div>
            <Switch
              data-ocid="settings-browser-notifications"
              checked={notifications.browser}
              onCheckedChange={(v) => {
                setNotifications((p) => ({ ...p, browser: v }));
                toast.success(
                  `Browser notifications ${v ? "enabled" : "disabled"}`,
                );
              }}
            />
          </div>
        </div>
      </div>

      {/* Appearance */}
      <div className="bg-card rounded-xl border border-border p-6 shadow-card space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center">
            <Palette className="w-4 h-4 text-accent" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-foreground">
              Appearance
            </h2>
            <p className="text-xs text-muted-foreground">
              Customize your interface
            </p>
          </div>
        </div>

        <Separator />

        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-foreground">Dark Mode</p>
            <p className="text-xs text-muted-foreground">
              Switch between light and dark theme
            </p>
          </div>
          <Switch
            data-ocid="settings-dark-mode"
            checked={darkMode}
            onCheckedChange={(v) => {
              setDarkMode(v);
              document.documentElement.classList.toggle("dark", v);
              toast.success(`${v ? "Dark" : "Light"} mode enabled`);
            }}
          />
        </div>
      </div>

      {/* Security */}
      <div className="bg-card rounded-xl border border-border p-6 shadow-card space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-destructive/10 flex items-center justify-center">
            <Shield className="w-4 h-4 text-destructive" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-foreground">Account</h2>
            <p className="text-xs text-muted-foreground">
              Manage your account settings
            </p>
          </div>
        </div>

        <Separator />

        <div className="flex items-center gap-2">
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground">
              admin@optitest.ai
            </p>
            <p className="text-xs text-muted-foreground">
              Administrator · Last login: today
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            data-ocid="settings-change-password"
            onClick={() =>
              toast.info("Password reset email sent to admin@optitest.ai")
            }
          >
            Change Password
          </Button>
        </div>
      </div>

      {/* Save / Reset */}
      <div className="flex items-center gap-3 pt-2">
        <Button
          onClick={handleSave}
          disabled={!isDirty}
          data-ocid="settings-save-btn"
          className="gap-2"
        >
          <Save className="w-4 h-4" />
          Save Changes
        </Button>
        {isDirty && (
          <Button
            variant="ghost"
            onClick={handleReset}
            data-ocid="settings-reset-btn"
          >
            Reset
          </Button>
        )}
        {isDirty && (
          <p className="text-xs text-muted-foreground">
            You have unsaved changes
          </p>
        )}
      </div>
    </div>
  );
}
