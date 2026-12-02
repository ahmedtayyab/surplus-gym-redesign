import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

const KEY = "sgf-demo-saved";
interface SavedCtx { saved: string[]; isSaved: (slug: string) => boolean; toggle: (slug: string) => boolean; remove: (slug: string) => void; clear: () => void }
const Ctx = createContext<SavedCtx | null>(null);

function read(): string[] {
  try { const v = JSON.parse(localStorage.getItem(KEY) ?? "[]"); return Array.isArray(v) ? v : []; } catch { return []; }
}

export function SavedProvider({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState<string[]>(read);
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch { /* storage unavailable: keep in memory */ } }, [saved]);
  const isSaved = useCallback((s: string) => saved.includes(s), [saved]);
  const toggle = useCallback((s: string) => {
    let added = false;
    setSaved((cur) => { added = !cur.includes(s); return added ? [...cur, s] : cur.filter((x) => x !== s); });
    return !saved.includes(s);
  }, [saved]);
  const remove = useCallback((s: string) => setSaved((cur) => cur.filter((x) => x !== s)), []);
  const clear = useCallback(() => setSaved([]), []);
  const value = useMemo(() => ({ saved, isSaved, toggle, remove, clear }), [saved, isSaved, toggle, remove, clear]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useSaved() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useSaved must be used inside SavedProvider");
  return c;
}
