"use client";

import { useCookieConsent } from "@/components/cookie-consent/CookieConsentProvider";

export function CookieSettingsButton({ className = "" }: { className?: string }) {
  const { reopenSettings } = useCookieConsent();
  return (
    <button type="button" onClick={reopenSettings} className={className}>
      Cookie settings
    </button>
  );
}
