"use client";

import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Download } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{
    outcome: "accepted" | "dismissed";
    platform: string;
  }>;
}

export default function InstallPWA() {
  const [installPrompt, setInstallPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);

  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    // Only run when launched as an installed standalone PWA
    const isStandalone = window.matchMedia(
      "(display-mode: standalone)",
    ).matches;

    if (isStandalone) {
      const targetWidth = 1200;
      const targetHeight = 768;

      // Resize first
      // Resize to a specific width and height (e.g., 1024x768)
      window.resizeTo(targetWidth, targetHeight);
      // Optional: Reposition on screen
      // Calculate center coordinates based on available screen space
      const left = Math.round((window.screen.availWidth - targetWidth) / 2);
      const top = Math.round((window.screen.availHeight - targetHeight) / 2);

      // Move to center
      window.moveTo(left, top);
      setIsInstalled(true);
    }

    const handleInstall = (event: Event) => {
      event.preventDefault();

      setInstallPrompt(event as BeforeInstallPromptEvent);
    };

    window.addEventListener("beforeinstallprompt", handleInstall);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleInstall);
    };
  }, []);

  const handleInstall = async () => {
    if (!installPrompt) return;

    await installPrompt.prompt();

    const result = await installPrompt.userChoice;

    if (result.outcome === "accepted") {
      setIsInstalled(true);
    }

    setInstallPrompt(null);
  };

  if (isInstalled || !installPrompt) return null;

  return (
    <Button onClick={handleInstall} className="px-6 w-full cursor-pointer">
      <Download /> Install App
    </Button>
  );
}
