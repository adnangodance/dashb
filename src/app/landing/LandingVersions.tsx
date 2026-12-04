import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Check, ChevronDown } from "lucide-react";
import "./LandingVersions.css";

// Each design of the landing page. "current" is the sharp design; numbered versions are restyles of it.
export const landingVersions = [
  { id: "current", label: "Current", short: "Current", note: "Sharp design" },
  { id: "stripe", label: "Version 1", short: "V1", note: "Stripe style" },
  { id: "ona", label: "Version 2", short: "V2", note: "Ona style" },
  { id: "hoplite", label: "Version 3", short: "V3", note: "Hoplite style" },
  { id: "accessgrid", label: "Version 4", short: "V4", note: "AccessGrid style" },
  { id: "headroom", label: "Version 5", short: "V5", note: "Headroom style" },
  { id: "mint", label: "Version 6", short: "V6", note: "Mintlify style" },
  { id: "paradigm", label: "Version 7", short: "V7", note: "Paradigm style" },
  { id: "bayesline", label: "Version 8", short: "V8", note: "Bayesline style" },
  { id: "interfere", label: "Version 9", short: "V9", note: "Interfere style" },
  { id: "pylon", label: "Version 10", short: "V10", note: "Pylon style" },
] as const;

export type LandingVersion = (typeof landingVersions)[number]["id"];

const STORAGE_KEY = "scriptlinkrx-landing-version";
const isVersion = (value: string | null): value is LandingVersion => landingVersions.some(version => version.id === value);

export function useLandingVersion() {
  const [version, setVersion] = useState<LandingVersion>(() => {
    const requested = new URLSearchParams(window.location.search).get("landing-version");
    if (isVersion(requested)) return requested;
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return isVersion(saved) ? saved : "current";
  });
  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, version);
    const url = new URL(window.location.href);
    if (url.searchParams.has("landing-version")) {
      url.searchParams.set("landing-version", version);
      window.history.replaceState(window.history.state, "", url);
    }
  }, [version]);
  return [version, setVersion] as const;
}

export function VersionMenu({ value, onChange }: { value: LandingVersion; onChange: (version: LandingVersion) => void }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const current = landingVersions.find(version => version.id === value) ?? landingVersions[0];

  useEffect(() => {
    if (!open) return;
    rootRef.current?.querySelector<HTMLButtonElement>('[aria-checked="true"]')?.focus();
    const close = (event: PointerEvent) => { if (!rootRef.current?.contains(event.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);

  function onMenuKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const items = [...(rootRef.current?.querySelectorAll<HTMLButtonElement>('[role="menuitemradio"]') ?? [])];
    const index = items.indexOf(document.activeElement as HTMLButtonElement);
    const moves: Record<string, number> = { ArrowDown: index + 1, ArrowUp: index - 1, Home: 0, End: items.length - 1 };
    if (event.key in moves) {
      event.preventDefault();
      items[(moves[event.key] + items.length) % items.length]?.focus();
    } else if (event.key === "Escape" || event.key === "Tab") {
      if (event.key === "Escape") { event.preventDefault(); buttonRef.current?.focus(); }
      setOpen(false);
    }
  }

  return <div ref={rootRef} className="slrx-version" data-open={open}>
    <button ref={buttonRef} type="button" className="slrx-version-button" aria-haspopup="menu" aria-expanded={open} aria-label={`Page version: ${current.label}`} onClick={() => setOpen(isOpen => !isOpen)}>
      <span className="slrx-version-prefix">Version</span>
      <span className="slrx-version-long">{current.id === "current" ? current.label : current.label.replace("Version ", "")}</span>
      <span className="slrx-version-short">{current.short}</span>
      <ChevronDown size={14} strokeWidth={1.8} aria-hidden="true" />
    </button>
    {open && <div className="slrx-version-menu" role="menu" aria-label="Page versions" onKeyDown={onMenuKeyDown}>
      {landingVersions.map(version => <button key={version.id} type="button" role="menuitemradio" aria-checked={version.id === value} className="slrx-version-item" onClick={() => { onChange(version.id); setOpen(false); buttonRef.current?.focus(); }}>
        <span><strong>{version.label}</strong><small>{version.note}</small></span>
        {version.id === value && <Check size={15} strokeWidth={2} aria-hidden="true" />}
      </button>)}
    </div>}
  </div>;
}
