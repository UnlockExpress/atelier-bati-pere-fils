
import { cookieConfig } from "../data/cookie-config";

export interface CookieConsent {
  necessary: true;
  externalServices: boolean;
}

interface StoredCookieConsent extends CookieConsent {
  savedAt: number;
}

const STORAGE_KEY = cookieConfig.storageKey;
const CONSENT_DURATION =
  cookieConfig.consentDurationDays * 24 * 60 * 60 * 1000;

export function getCookieConsent(): CookieConsent | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return null;

    const parsed: unknown = JSON.parse(saved);

    if (
      typeof parsed !== "object" ||
      parsed === null ||
      !("externalServices" in parsed) ||
      typeof parsed.externalServices !== "boolean" ||
      !("savedAt" in parsed) ||
      typeof parsed.savedAt !== "number"
    ) {
      return null;
    }

    const consent = parsed as StoredCookieConsent;

    if (Date.now() - consent.savedAt > CONSENT_DURATION) {
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }

    return {
      necessary: true,
      externalServices: consent.externalServices,
    };
  } catch {
    return null;
  }
}

export function saveCookieConsent(externalServices: boolean): void {
  const consent: StoredCookieConsent = {
    necessary: true,
    externalServices,
    savedAt: Date.now(),
  };

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(consent));
  } catch {
    // Le choix ne pourra pas être conservé si le stockage est indisponible.
  }

  window.dispatchEvent(
    new CustomEvent<StoredCookieConsent>("cookie-consent-updated", {
      detail: consent,
    })
  );
}

function initializeCookieConsent(): void {
  const banner = document.querySelector<HTMLElement>("#cookie-banner");
  const preferences = document.querySelector<HTMLElement>(
    "#cookie-preferences"
  );

  if (!banner || !preferences) return;

  const externalToggle = preferences.querySelector<HTMLInputElement>(
    "#cookie-external-services"
  );

  const showBanner = (): void => {
    banner.hidden = false;
    preferences.hidden = true;
  };

  const showPreferences = (): void => {
    const consent = getCookieConsent();

    if (externalToggle) {
      externalToggle.checked = consent?.externalServices ?? false;
    }

    banner.hidden = true;
    preferences.hidden = false;
  };

  const hideAll = (): void => {
    banner.hidden = true;
    preferences.hidden = true;
  };

  const updateMaps = (): void => {
    const consent = getCookieConsent();

    document.querySelectorAll<HTMLElement>("[data-google-map]").forEach((map) => {
      const placeholder = map.querySelector<HTMLElement>(
        "[data-map-placeholder]"
      );

      const iframe = map.querySelector<HTMLIFrameElement>(
        "[data-map-iframe]"
      );

      if (!iframe) return;

      if (consent?.externalServices) {
        const source = iframe.dataset.src;

        if (source && iframe.getAttribute("src") !== source) {
          iframe.src = source;
        }

        iframe.hidden = false;

        if (placeholder) {
          placeholder.hidden = true;
        }
      } else {
        iframe.removeAttribute("src");
        iframe.hidden = true;

        if (placeholder) {
          placeholder.hidden = false;
        }
      }
    });
  };

  if (getCookieConsent()) {
    hideAll();
  } else {
    showBanner();
  }

  document.addEventListener("click", (event: MouseEvent) => {
    const target = event.target;

    if (!(target instanceof Element)) return;

    if (target.closest("[data-cookie-accept]")) {
      saveCookieConsent(true);
      hideAll();
      return;
    }

    if (target.closest("[data-cookie-reject]")) {
      saveCookieConsent(false);
      hideAll();
      return;
    }

    if (target.closest("[data-cookie-customize]")) {
      showPreferences();
      return;
    }

    if (target.closest("[data-cookie-save]")) {
      saveCookieConsent(externalToggle?.checked ?? false);
      hideAll();
      return;
    }

    if (target.closest("[data-cookie-settings]")) {
      showPreferences();
      return;
    }

    if (target.closest("[data-cookie-back]")) {
      showBanner();
    }
  });

  updateMaps();

  window.addEventListener("cookie-consent-updated", updateMaps);
}

function startCookieConsent(): void {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeCookieConsent, {
      once: true,
    });
  } else {
    initializeCookieConsent();
  }
}

startCookieConsent();
