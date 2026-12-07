import { useEffect, useRef, useState } from "react";

const TURNSTILE_SCRIPT_SRC =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

let turnstileScriptPromise = null;

function loadTurnstileScript() {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("Turnstile can only load in the browser"));
  }
  if (window.turnstile) {
    return Promise.resolve(window.turnstile);
  }
  if (turnstileScriptPromise) {
    return turnstileScriptPromise;
  }

  turnstileScriptPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector(
      'script[src^="https://challenges.cloudflare.com/turnstile/v0/api.js"]'
    );
    if (existing) {
      if (window.turnstile) {
        resolve(window.turnstile);
        return;
      }
      existing.addEventListener("load", () => resolve(window.turnstile), {
        once: true,
      });
      existing.addEventListener(
        "error",
        () => {
          turnstileScriptPromise = null;
          reject(new Error("Failed to load Cloudflare Turnstile script"));
        },
        { once: true }
      );
      return;
    }

    const script = document.createElement("script");
    script.src = TURNSTILE_SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    script.onload = () => {
      if (window.turnstile) {
        resolve(window.turnstile);
      } else {
        turnstileScriptPromise = null;
        reject(new Error("Turnstile API unavailable after script load"));
      }
    };
    script.onerror = () => {
      turnstileScriptPromise = null;
      reject(new Error("Failed to load Cloudflare Turnstile script"));
    };
    document.head.appendChild(script);
  });

  return turnstileScriptPromise;
}

export default function TurnstileWidget({
  onTokenChange,
  resetSignal = 0,
  theme = "light",
  size = "flexible",
  className = "",
}) {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const containerRef = useRef(null);
  const widgetIdRef = useRef(null);
  const onTokenChangeRef = useRef(onTokenChange);
  const [widgetError, setWidgetError] = useState("");

  useEffect(() => {
    onTokenChangeRef.current = onTokenChange;
  }, [onTokenChange]);

  useEffect(() => {
    if (!siteKey) return;

    let cancelled = false;

    loadTurnstileScript()
      .then((turnstile) => {
        if (cancelled || !containerRef.current || !turnstile) return;

        // Clear any leftover DOM before rendering a fresh explicit widget
        if (widgetIdRef.current !== null) {
          try {
            turnstile.remove(widgetIdRef.current);
          } catch {
            // Ignore cleanup errors if already removed
          }
          widgetIdRef.current = null;
        }

        setWidgetError("");
        widgetIdRef.current = turnstile.render(containerRef.current, {
          sitekey: siteKey,
          theme,
          size,
          callback: (token) => {
            setWidgetError("");
            onTokenChangeRef.current?.(token);
          },
          "expired-callback": () => {
            onTokenChangeRef.current?.("");
          },
          "timeout-callback": () => {
            onTokenChangeRef.current?.("");
          },
          "error-callback": () => {
            onTokenChangeRef.current?.("");
            setWidgetError(
              "Security check failed to load. Please refresh and try again."
            );
          },
        });
      })
      .catch(() => {
        if (!cancelled) {
          onTokenChangeRef.current?.("");
          setWidgetError(
            "Unable to load security verification. Please check your connection."
          );
        }
      });

    return () => {
      cancelled = true;
      if (widgetIdRef.current !== null && window.turnstile) {
        try {
          window.turnstile.remove(widgetIdRef.current);
        } catch {
          // Ignore cleanup errors on unmount
        }
        widgetIdRef.current = null;
      }
    };
  }, [siteKey, theme, size]);

  useEffect(() => {
    if (!resetSignal || !siteKey) return;
    onTokenChangeRef.current?.("");
    if (widgetIdRef.current !== null && window.turnstile) {
      try {
        window.turnstile.reset(widgetIdRef.current);
      } catch {
        // Ignore reset errors if widget isn't mounted yet
      }
    }
  }, [resetSignal, siteKey]);

  if (!siteKey) {
    if (process.env.NODE_ENV === "production") {
      return (
        <p role="alert" className="text-sm text-red-600">
          Security verification is not configured.
        </p>
      );
    }

    return (
      <div className="rounded-lg border border-dashed border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-800">
        Turnstile widget inactive in development (set{" "}
        <code>NEXT_PUBLIC_TURNSTILE_SITE_KEY</code> to enable).
      </div>
    );
  }

  return (
    <div className={className}>
      <div ref={containerRef} className="min-h-[65px] w-full" />
      {widgetError && (
        <p role="status" aria-live="polite" className="mt-1.5 text-sm text-red-600">
          {widgetError}
        </p>
      )}
    </div>
  );
}
