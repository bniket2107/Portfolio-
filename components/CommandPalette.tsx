'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, CornerDownLeft, ArrowUp, ArrowDown, Command } from 'lucide-react';
import { commandItems, profileData } from '@/constants';
import type { CommandItem } from '@/types';
import { cn } from '@/lib/utils';

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const openRef = useRef(false);

  const openPalette = () => {
    setQuery('');
    setActive(0);
    setOpen(true);
  };

  // Keep a ref in sync so the global keydown listener can toggle without rebinding.
  useEffect(() => {
    openRef.current = open;
  }, [open]);

  // Open / close
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        if (openRef.current) setOpen(false);
        else openPalette();
      }
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Focus the input when the palette opens. No state writes here.
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => inputRef.current?.focus(), 40);
    return () => clearTimeout(t);
  }, [open]);

  const results = useMemo<CommandItem[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commandItems;
    return commandItems.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q) ||
        (c.keywords?.toLowerCase().includes(q) ?? false)
    );
  }, [query]);

  // Keep active row in view
  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>(`[data-idx="${active}"]`);
    el?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  const run = (item?: CommandItem) => {
    if (!item) return;
    setOpen(false);
    // Route every action through a synthesized anchor click so SmoothScroll
    // can intercept in-page jumps, and external/download links behave normally.
    const a = document.createElement('a');
    a.href = item.href ?? '#';
    if (item.external) {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    }
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const onKeyNav = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((a) => (a + 1) % results.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => (a - 1 + results.length) % results.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      run(results[active]);
    }
  };

  // Group results preserving order
  const groups = useMemo(() => {
    const map = new Map<string, CommandItem[]>();
    results.forEach((r) => {
      const arr = map.get(r.group) ?? [];
      arr.push(r);
      map.set(r.group, arr);
    });
    let idx = 0;
    return Array.from(map.entries()).map(([group, items]) => ({
      group,
      items: items.map((item) => ({ item, idx: idx++ })),
    }));
  }, [results]);

  return (
    <>
      {/* Trigger hint */}
      <button
        type="button"
        onClick={openPalette}
        className="group fixed bottom-5 right-5 z-40 hidden items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-2 text-xs text-muted-foreground backdrop-blur transition-colors hover:border-accent/40 hover:text-foreground md:flex"
        aria-label="Open command palette"
      >
        <Search className="size-3.5" />
        <span>Command</span>
        <kbd className="flex items-center gap-0.5 rounded border border-border bg-background px-1.5 py-0.5 font-mono-label text-[0.6rem] text-muted-foreground">
          <Command className="size-2.5" />K
        </kbd>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[150] flex items-start justify-center p-4 pt-[14vh]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            {/* Scrim */}
            <button
              type="button"
              aria-label="Close command palette"
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />

            {/* Panel */}
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Command palette"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-black/50"
              onKeyDown={onKeyNav}
            >
              {/* Input */}
              <div className="flex items-center gap-3 border-b border-border px-4">
                <Search className="size-4 shrink-0 text-muted-foreground" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActive(0);
                  }}
                  placeholder="Search sections, actions…"
                  className="h-12 w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                  aria-label="Search commands"
                  autoComplete="off"
                  spellCheck={false}
                />
                <kbd className="hidden shrink-0 rounded border border-border bg-background px-1.5 py-0.5 font-mono-label text-[0.6rem] text-muted-foreground sm:block">
                  ESC
                </kbd>
              </div>

              {/* Results */}
              <div ref={listRef} className="max-h-[52vh] overflow-y-auto p-2">
                {groups.length === 0 ? (
                  <p className="px-3 py-8 text-center text-sm text-muted-foreground">
                    No results for “{query}”.
                  </p>
                ) : (
                  groups.map(({ group, items }) => (
                    <div key={group} className="mb-1">
                      <p className="px-3 py-2 font-mono-label text-muted-foreground">{group}</p>
                      {items.map(({ item, idx }) => (
                        <button
                          key={item.id}
                          type="button"
                          data-idx={idx}
                          onMouseEnter={() => setActive(idx)}
                          onClick={() => run(item)}
                          className={cn(
                            'flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition-colors',
                            idx === active
                              ? 'bg-secondary text-foreground'
                              : 'text-muted-foreground hover:bg-secondary/60 hover:text-foreground'
                          )}
                        >
                          <span>{item.label}</span>
                          {idx === active && (
                            <CornerDownLeft className="size-3.5 text-accent" />
                          )}
                        </button>
                      ))}
                    </div>
                  ))
                )}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between border-t border-border px-4 py-2.5 text-[0.7rem] text-muted-foreground">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <ArrowUp className="size-3" />
                    <ArrowDown className="size-3" />
                    navigate
                  </span>
                  <span className="flex items-center gap-1">
                    <CornerDownLeft className="size-3" />
                    select
                  </span>
                </div>
                <a
                  href={`mailto:${profileData.email}`}
                  className="transition-colors hover:text-accent"
                >
                  {profileData.email}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}