import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Check, ChevronDown, Star } from "lucide-react";
import "./LandingVersions.css";

// Each design of the landing page. "current" is the sharp design; numbered versions are restyles of it.
export const landingVersions = [
  { id: "current", label: "Current", short: "Current", note: "Sharp design" },
  { id: "stripe", label: "Version 1", short: "V1", note: "Stripe style" },
  { id: "ona", label: "Version 2", short: "V2", note: "Ona style" },
  { id: "hoplite", label: "Version 3", short: "V3", note: "Hoplite style" },
  { id: "accessgrid", label: "Version 4", short: "V4", note: "AccessGrid · rebuilt" },
  { id: "headroom", label: "Version 5", short: "V5", note: "Headroom style" },
  { id: "mint", label: "Version 6", short: "V6", note: "Mintlify style" },
  { id: "paradigm", label: "Version 7", short: "V7", note: "Paradigm style" },
  { id: "bayesline", label: "Version 8", short: "V8", note: "Bayesline style" },
  { id: "interfere", label: "Version 9", short: "V9", note: "Interfere style" },
  { id: "pylon", label: "Version 10", short: "V10", note: "Pylon style" },
  { id: "cal", label: "Version 11", short: "V11", note: "Cal.com style" },
  { id: "mercury", label: "Mercury", short: "Mercury", note: "Editorial · connected care" },
  { id: "attio", label: "Version 12", short: "V12", note: "Attio style" },
  { id: "ramp", label: "Version 13", short: "V13", note: "Ramp style" },
  { id: "vercel", label: "Version 14", short: "V14", note: "Vercel style" },
  { id: "raycast", label: "Raycast", short: "Raycast", note: "Dark · connected pharmacy workspace" },
  { id: "airtable", label: "Version 15", short: "V15", note: "Airtable style" },
  { id: "retool", label: "Version 16", short: "V16", note: "Retool style" },
  { id: "zapier", label: "Zapier", short: "Zapier", note: "Warm · connected care" },
  { id: "render", label: "Version 17", short: "V17", note: "Render style" },
  { id: "airsheet", label: "Airtable sheet", short: "Sheet", note: "Airtable style · spreadsheet views" },
  { id: "linear", label: "Version 18", short: "V18", note: "Linear style" },
  { id: "asana", label: "Version 19", short: "V19", note: "Asana style" },
  { id: "notion", label: "Version 20", short: "V20", note: "Notion style · clinical workspace" },
  { id: "issues", label: "Linear issues", short: "Issues", note: "Linear style · order workspace" },
  { id: "neon", label: "Version 21", short: "V21", note: "Neon style" },
  { id: "prism", label: "Photon prism", short: "Prism", note: "Photon Health style · pharmacy choice" },
  { id: "dockyard", label: "Terminal yard", short: "Yard", note: "Terminal Industries style · cinematic scroll" },
  { id: "clearglass", label: "Clear glass", short: "Glass", note: "Clear Street style · glass bars" },
  { id: "onadot", label: "Ona dots", short: "Dots", note: "Ona style, closer take · live dot field" },
  { id: "amie", label: "Version 22", short: "V22", note: "Amie style" },
  { id: "clerk", label: "Version 23", short: "V23", note: "Clerk style" },
  { id: "pageloop", label: "Version 25", short: "V25", note: "Pageloop style" },
  { id: "healthgorilla", label: "Version 26", short: "V26", note: "Health Gorilla style" },
  { id: "nurx", label: "Version 31", short: "V31", note: "Nurx style" },
  { id: "superhuman", label: "Version 33", short: "V33", note: "Superhuman style" },
  { id: "wise", label: "Version 37", short: "V37", note: "Wise style" },
  { id: "clay", label: "Version 40", short: "V40", note: "Clay style" },
  { id: "clay1", label: "Version 40.1", short: "V40.1", note: "Clay style · Bento grid" },
  { id: "clay2", label: "Version 40.2", short: "V40.2", note: "Clay style · Storyline" },
  { id: "clay3", label: "Version 40.3", short: "V40.3", note: "Clay style · Hands-on demos" },
  { id: "clay4", label: "Version 40.4", short: "V40.4", note: "Clay style · Editorial" },
  { id: "clay5", label: "Version 40.5", short: "V40.5", note: "Clay style · Product windows" },
  { id: "github", label: "Version 41", short: "V41", note: "GitHub style" },
  { id: "deno", label: "Version 44", short: "V44", note: "Deno style" },
  { id: "paddle", label: "Version 45", short: "V45", note: "Paddle style" },
  { id: "prisma", label: "Version 52", short: "V52", note: "Prisma style" },
  { id: "turso", label: "Version 53", short: "V53", note: "Turso style" },
  { id: "zed", label: "Version 54", short: "V54", note: "Zed style" },
  { id: "vanta", label: "Version 56", short: "V56", note: "Vanta style" },
  { id: "loops", label: "Version 58", short: "V58", note: "Loops style" },
  { id: "pinecone", label: "Version 60", short: "V60", note: "Pinecone style" },
  { id: "pine1", label: "Version 60.1", short: "V60.1", note: "Pinecone style · Guided tour" },
  { id: "pine2", label: "Version 60.2", short: "V60.2", note: "Pinecone style · Before and after" },
  { id: "pine3", label: "Version 60.3", short: "V60.3", note: "Pinecone style · By role" },
  { id: "pine4", label: "Version 60.4", short: "V60.4", note: "Pinecone style · Network and compliance" },
  { id: "pine5", label: "Version 60.5", short: "V60.5", note: "Pinecone style · One order, end to end" },
  { id: "pine6", label: "Version 60.6", short: "V60.6", note: "Pinecone style · Answers first" },
  { id: "langchain", label: "Version 61", short: "V61", note: "LangChain style" },
  { id: "glean", label: "Version 62", short: "V62", note: "Glean style" },
  { id: "decagon", label: "Version 64", short: "V64", note: "Decagon style" },
  { id: "doximity", label: "Version 67", short: "V67", note: "Doximity style" },
  { id: "hinge", label: "Version 69", short: "V69", note: "Hinge style" },
  { id: "suno", label: "Version 70", short: "V70", note: "Suno style" },
  { id: "bolt", label: "Version 71", short: "V71", note: "Bolt style" },
  { id: "vzero", label: "Version 72", short: "V72", note: "v0 style" },
  { id: "amazonrx", label: "Version 73", short: "V73", note: "Amazon Pharmacy style" },
  { id: "empower", label: "Version 74", short: "V74", note: "Empower Pharmacy style" },
  { id: "strive", label: "Version 75", short: "V75", note: "Strive Pharmacy style" },
  { id: "bem", label: "Version 76", short: "V76", note: "bem style" },
] as const;

export type LandingVersion = (typeof landingVersions)[number]["id"];

// The other versions are hidden for now (2026-12-11): the page always shows Current, whatever the
// address or a saved choice says, and the header's version and favorites menus are not drawn. The
// versions themselves are untouched; set this to false to bring them all back.
const ONLY_CURRENT = true;

const STORAGE_KEY = "scriptlinkrx-landing-version";
const isVersion = (value: string | null): value is LandingVersion => landingVersions.some(version => version.id === value);

export function useLandingVersion() {
  const [version, setVersion] = useState<LandingVersion>(() => {
    if (ONLY_CURRENT) return "current";
    const requested = new URLSearchParams(window.location.search).get("landing-version");
    if (isVersion(requested)) return requested;
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return isVersion(saved) ? saved : "current";
  });
  useEffect(() => {
    // While the versions are hidden, the saved choice and the address are left as they are.
    if (ONLY_CURRENT) return;
    window.localStorage.setItem(STORAGE_KEY, version);
    const url = new URL(window.location.href);
    // Keep the address in step with the version on screen, so a copied link opens the same one.
    if (url.searchParams.get("landing-version") !== version) {
      url.searchParams.set("landing-version", version);
      window.history.replaceState(window.history.state, "", url);
    }
  }, [version]);
  return [ONLY_CURRENT ? "current" : version, setVersion] as const;
}

const FAVORITES_KEY = "scriptlinkrx-landing-favorites";
const FAVORITES_EVENT = "scriptlinkrx-landing-favorites";
function readFavorites(): LandingVersion[] {
  try {
    const saved: unknown = JSON.parse(window.localStorage.getItem(FAVORITES_KEY) ?? "[]");
    return Array.isArray(saved) ? saved.filter((id): id is LandingVersion => isVersion(id)) : [];
  } catch { return []; }
}

// Favorites are kept in this browser only, and shared between every header on the page.
function useFavoriteVersions() {
  const [favorites, setFavorites] = useState(readFavorites);
  useEffect(() => {
    const sync = () => setFavorites(readFavorites());
    window.addEventListener(FAVORITES_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => { window.removeEventListener(FAVORITES_EVENT, sync); window.removeEventListener("storage", sync); };
  }, []);
  const toggle = (id: LandingVersion) => {
    const current = readFavorites();
    const next = current.includes(id) ? current.filter(item => item !== id) : [...current, id];
    window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(FAVORITES_EVENT));
  };
  return [favorites, toggle] as const;
}

// Opens/closes a header menu: closes on outside press, and moves focus with the arrow keys.
function useHeaderMenu(itemSelector: string) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (event: PointerEvent) => { if (!rootRef.current?.contains(event.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);
  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const items = [...(rootRef.current?.querySelectorAll<HTMLButtonElement>(itemSelector) ?? [])];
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
  return { open, setOpen, rootRef, buttonRef, onKeyDown };
}

export function VersionMenu(props: { value: LandingVersion; onChange: (version: LandingVersion) => void }) {
  return ONLY_CURRENT ? null : <VersionMenus {...props} />;
}

function VersionMenus({ value, onChange }: { value: LandingVersion; onChange: (version: LandingVersion) => void }) {
  const { open, setOpen, rootRef, buttonRef, onKeyDown } = useHeaderMenu('[role="menuitemradio"]');
  const current = landingVersions.find(version => version.id === value) ?? landingVersions[0];

  useEffect(() => {
    if (open) rootRef.current?.querySelector<HTMLButtonElement>('[aria-checked="true"]')?.focus();
  }, [open, rootRef]);

  return <div className="slrx-version-group">
    <div ref={rootRef} className="slrx-version" data-open={open}>
      <button ref={buttonRef} type="button" className="slrx-version-button" aria-haspopup="menu" aria-expanded={open} aria-label={`Page version: ${current.label}`} onClick={() => setOpen(isOpen => !isOpen)}>
        <span className="slrx-version-prefix">Version</span>
        <span className="slrx-version-long">{current.id === "current" ? current.label : current.label.replace("Version ", "")}</span>
        <span className="slrx-version-short">{current.short}</span>
        <ChevronDown size={14} strokeWidth={1.8} aria-hidden="true" />
      </button>
      {open && <div className="slrx-version-menu" role="menu" aria-label="Page versions" onKeyDown={onKeyDown}>
        {landingVersions.map(version => <button key={version.id} type="button" role="menuitemradio" aria-checked={version.id === value} className="slrx-version-item" onClick={() => { onChange(version.id); setOpen(false); buttonRef.current?.focus(); }}>
          <span><strong>{version.label}</strong><small>{version.note}</small></span>
          {version.id === value && <Check size={15} strokeWidth={2} aria-hidden="true" />}
        </button>)}
      </div>}
    </div>
    <FavoriteVersionsMenu value={value} onChange={onChange} />
  </div>;
}

// "Add favorite versions": star the versions worth keeping, then jump between them from the top of the menu.
function FavoriteVersionsMenu({ value, onChange }: { value: LandingVersion; onChange: (version: LandingVersion) => void }) {
  const { open, setOpen, rootRef, buttonRef, onKeyDown } = useHeaderMenu(".slrx-version-menu button");
  const [favorites, toggle] = useFavoriteVersions();
  const saved = landingVersions.filter(version => favorites.includes(version.id));

  return <div ref={rootRef} className="slrx-version slrx-favorites" data-open={open}>
    <button ref={buttonRef} type="button" className="slrx-version-button slrx-favorites-button" aria-haspopup="dialog" aria-expanded={open} aria-label={`Add favorite versions (${saved.length} saved)`} title="Add favorite versions" onClick={() => setOpen(isOpen => !isOpen)}>
      <Star size={15} strokeWidth={1.8} data-filled={saved.length > 0} aria-hidden="true" />
      <span className="slrx-favorites-label">Add favorite versions</span>
      {saved.length > 0 && <span className="slrx-favorites-count">{saved.length}</span>}
    </button>
    {open && <div className="slrx-version-menu slrx-favorites-menu" role="dialog" aria-label="Add favorite versions" onKeyDown={onKeyDown}>
      <p className="slrx-favorites-title">Your favorites</p>
      {saved.length === 0 && <p className="slrx-favorites-empty">None yet. Star a version below to keep it here.</p>}
      {saved.map(version => <div key={version.id} className="slrx-favorites-row">
        <button type="button" className="slrx-version-item" aria-current={version.id === value || undefined} onClick={() => { onChange(version.id); setOpen(false); buttonRef.current?.focus(); }}>
          <span><strong>{version.label}</strong><small>{version.note}</small></span>
          {version.id === value && <Check size={15} strokeWidth={2} aria-hidden="true" />}
        </button>
        <button type="button" className="slrx-favorites-star" aria-label={`Remove ${version.label} from favorites`} onClick={() => toggle(version.id)}><Star size={15} strokeWidth={1.8} data-filled="true" aria-hidden="true" /></button>
      </div>)}
      <p className="slrx-favorites-title">Add favorite versions</p>
      {landingVersions.map(version => {
        const on = favorites.includes(version.id);
        return <button key={version.id} type="button" className="slrx-version-item slrx-favorites-add" aria-pressed={on} onClick={() => toggle(version.id)}>
          <span><strong>{version.label}</strong><small>{version.note}</small></span>
          <Star size={15} strokeWidth={1.8} data-filled={on} aria-hidden="true" />
        </button>;
      })}
    </div>}
  </div>;
}
