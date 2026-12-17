import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Bell, Volume2, Key, Shield, Gauge, Save } from "lucide-react";

const Settings = () => {
  const [sensitivity, setSensitivity] = useState(75);
  const [notifSound, setNotifSound] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(false);
  const [autoRecord, setAutoRecord] = useState(true);

  const Toggle = ({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) => (
    <button
      onClick={() => onChange(!checked)}
      className={`relative w-10 h-5 rounded-full transition-colors duration-200 ${checked ? "bg-primary" : "bg-muted"}`}
    >
      <span className={`absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-foreground transition-transform duration-200 ${checked ? "translate-x-5" : ""}`} />
    </button>
  );

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <h1 className="text-2xl md:text-3xl font-bold mb-8">Settings</h1>

          <div className="grid lg:grid-cols-4 gap-8 max-w-5xl">
            {/* Sidebar */}
            <nav className="space-y-1">
              {[
                { icon: Gauge, label: "Detection", active: true },
                { icon: Bell, label: "Notifications" },
                { icon: Key, label: "API Keys" },
                { icon: Shield, label: "Security" },
              ].map((item, i) => (
                <button
                  key={i}
                  className={`flex items-center gap-2 w-full px-3 py-2 text-sm rounded-md transition-colors duration-200 ${
                    item.active ? "bg-primary/10 text-primary font-medium" : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  <item.icon size={16} />
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Content */}
            <div className="lg:col-span-3 space-y-6">
              {/* Sensitivity */}
              <div className="rounded-lg border border-border bg-card p-6">
                <h2 className="text-base font-semibold mb-4 flex items-center gap-2">
                  <Gauge size={18} className="text-primary" /> Detection Sensitivity
                </h2>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Sensitivity Level</span>
                    <span className="font-mono-accent text-primary">{sensitivity}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={sensitivity}
                    onChange={(e) => setSensitivity(Number(e.target.value))}
                    className="w-full accent-primary"
                  />
                  <p className="text-xs text-muted-foreground">Higher values increase detection accuracy but may generate more alerts.</p>
                </div>
              </div>

              {/* Notifications */}
              <div className="rounded-lg border border-border bg-card p-6">
                <h2 className="text-base font-semibold mb-4 flex items-center gap-2">
                  <Bell size={18} className="text-primary" /> Notifications
                </h2>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">Notification Sound</p>
                      <p className="text-xs text-muted-foreground">Play audio alerts on detection</p>
                    </div>
                    <Toggle checked={notifSound} onChange={setNotifSound} />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">Email Alerts</p>
                      <p className="text-xs text-muted-foreground">Receive email on suspicious activity</p>
                    </div>
                    <Toggle checked={emailAlerts} onChange={setEmailAlerts} />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">Auto-Record on Alert</p>
                      <p className="text-xs text-muted-foreground">Automatically save footage when alerts trigger</p>
                    </div>
                    <Toggle checked={autoRecord} onChange={setAutoRecord} />
                  </div>
                </div>
              </div>

              {/* API Keys */}
              <div className="rounded-lg border border-border bg-card p-6">
                <h2 className="text-base font-semibold mb-4 flex items-center gap-2">
                  <Key size={18} className="text-primary" /> API Keys
                </h2>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm text-muted-foreground block mb-1">API Key</label>
                    <div className="flex gap-2">
                      <input
                        type="password"
                        value="sk-xxxxxxxxxxxxxxxxxxxx"
                        readOnly
                        className="flex-1 px-3 py-2 rounded-md border border-border bg-muted text-sm font-mono-accent"
                      />
                      <Button variant="outline" size="sm">Copy</Button>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">Use this key to integrate with external services.</p>
                </div>
              </div>

              <Button variant="hero" className="gap-2">
                <Save size={16} /> Save Settings
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Settings;
