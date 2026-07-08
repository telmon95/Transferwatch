"use client";

import { useEffect, useState } from "react";
import { Switch } from "@/components/ui/switch";
import { ThemeSelector } from "@/components/ui/theme-toggle";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const STORAGE_KEY = "transferhub:preferences";

interface Prefs {
  transferAlerts: boolean;
  weeklyDigest: boolean;
  rumours: boolean;
  compactCards: boolean;
}

const DEFAULTS: Prefs = {
  transferAlerts: true,
  weeklyDigest: false,
  rumours: true,
  compactCards: false,
};

const TOGGLES: { key: keyof Prefs; title: string; description: string }[] = [
  {
    key: "transferAlerts",
    title: "Transfer alerts",
    description: "Get notified when players on your watchlist move.",
  },
  {
    key: "weeklyDigest",
    title: "Weekly digest",
    description: "A summary of the biggest deals every Monday.",
  },
  {
    key: "rumours",
    title: "Show rumours",
    description: "Include unconfirmed rumours in transfer feeds.",
  },
  {
    key: "compactCards",
    title: "Compact cards",
    description: "Display denser cards across lists.",
  },
];

export function AppearanceCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Appearance</CardTitle>
        <CardDescription>
          Choose how TransferHub looks on this device.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ThemeSelector />
      </CardContent>
    </Card>
  );
}

export function NotificationCard() {
  const [prefs, setPrefs] = useState<Prefs>(DEFAULTS);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setPrefs({ ...DEFAULTS, ...JSON.parse(raw) });
    } catch {
      // ignore
    }
    setHydrated(true);
  }, []);

  const update = (key: keyof Prefs, value: boolean) => {
    setPrefs((prev) => {
      const next = { ...prev, [key]: value };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Notifications & feed</CardTitle>
        <CardDescription>
          Control what you see and how you&apos;re notified.
        </CardDescription>
      </CardHeader>
      <CardContent className="divide-y divide-border">
        {TOGGLES.map((t) => (
          <div
            key={t.key}
            className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"
          >
            <div>
              <p className="text-sm font-medium">{t.title}</p>
              <p className="text-sm text-muted-foreground">{t.description}</p>
            </div>
            <Switch
              checked={hydrated ? prefs[t.key] : DEFAULTS[t.key]}
              onChange={(v) => update(t.key, v)}
              disabled={!hydrated}
              label={t.title}
            />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
