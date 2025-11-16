import { useEffect, useState } from "react";

export default function InstallButton() {
  const [deferred, setDeferred] = useState(null);
  const [installed, setInstalled] = useState(
    window.matchMedia?.("(display-mode: standalone)").matches
  );
  const [showFallback, setShowFallback] = useState(false);
 
  useEffect(() => {
    const onBeforeInstall = (e) => {
      e.preventDefault();
      setDeferred(e);
      setShowFallback(false);
    };
    const onAppInstalled = () => {
      setInstalled(true);
      setDeferred(null);
      setShowFallback(false);
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstall, { once: true });
    window.addEventListener("appinstalled", onAppInstalled);

    // In dev, BIP may not fire → show a hint
    const t = setTimeout(() => {
      if (!installed && !deferred) setShowFallback(true);
    }, 2500);

    return () => {
      clearTimeout(t);
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onAppInstalled);
    };
  }, [installed, deferred]);

  if (installed) return null;

  if (deferred) {
    return (
      <button
        onClick={async () => {
          deferred.prompt();
          const { outcome } = await deferred.userChoice.catch(() => ({ outcome: "dismissed" }));
          if (outcome === "accepted") setDeferred(null);
        }}
        className="fixed left-4 bottom-4 px-4 py-2 rounded-full border border-white/40 bg-white/10 text-sm hover:bg-white/20"
      >
        Install app
      </button>
    );
  }

  if (showFallback) {
    return (
      <button
        onClick={() =>
          alert(
            "To install:\n\n• Chrome: address bar install icon or ⋮ → Save & share → Install page as app.\n• Edge: ⋯ → Apps → Install this site as an app."
          )
        }
        className="fixed left-4 bottom-4 px-3 py-2 rounded-full border border-white/30 bg-white/10 text-xs"
      >
        Install (open browser menu)
      </button>
    );
  }

  return null;
}
