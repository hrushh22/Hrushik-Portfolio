import { useEffect, useMemo, useRef, useState } from 'react';

export interface PaletteItem {
  id: string;
  label: string;
  group: string;
  hint?: string;
  href: string;
  external?: boolean;
}

interface Props {
  items: PaletteItem[];
}

const norm = (s: string) => s.toLowerCase();

function matches(item: PaletteItem, query: string): boolean {
  if (!query) return true;
  const hay = norm(`${item.label} ${item.hint ?? ''} ${item.group}`);
  return norm(query).split(/\s+/).filter(Boolean).every((t) => hay.includes(t));
}

export default function CommandPalette({ items }: Props) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const cleanupRef = useRef<(() => void) | null>(null);

  const results = useMemo(() => items.filter((i) => matches(i, query)), [items, query]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement)?.closest?.('input, textarea, [contenteditable]');
      if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === '/' && !typing && !open) {
        e.preventDefault();
        setOpen(true);
      } else if (e.key === 'Escape' && open) {
        setOpen(false);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener('keydown', onKey);
    window.addEventListener('palette:open', onOpen);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('palette:open', onOpen);
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      returnFocus.current = document.activeElement as HTMLElement | null;
      setQuery('');
      setActive(0);
      document.documentElement.style.overflow = 'hidden';
      requestAnimationFrame(() => inputRef.current?.focus());
      // Track the visible area so the on-screen keyboard never covers the results
      const vv = window.visualViewport;
      const sync = () => {
        const h = vv ? vv.height : window.innerHeight;
        const top = vv ? vv.offsetTop : 0;
        document.documentElement.style.setProperty('--cp-vh', `${h}px`);
        document.documentElement.style.setProperty('--cp-top', `${top}px`);
      };
      sync();
      vv?.addEventListener('resize', sync);
      vv?.addEventListener('scroll', sync);
      const prevCleanup = () => {
        vv?.removeEventListener('resize', sync);
        vv?.removeEventListener('scroll', sync);
        document.documentElement.style.removeProperty('--cp-vh');
        document.documentElement.style.removeProperty('--cp-top');
      };
      cleanupRef.current = prevCleanup;
    } else {
      cleanupRef.current?.();
      cleanupRef.current = null;
      document.documentElement.style.overflow = '';
      returnFocus.current?.focus?.();
    }
    return () => {
      document.documentElement.style.overflow = '';
      cleanupRef.current?.();
      cleanupRef.current = null;
    };
  }, [open]);

  useEffect(() => setActive(0), [query]);

  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [active, results]);

  const go = (item: PaletteItem | undefined) => {
    if (!item) return;
    setOpen(false);
    if (item.external) window.open(item.href, '_blank', 'noopener,noreferrer');
    else window.location.assign(item.href);
  };

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, Math.max(results.length - 1, 0)));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      go(results[active]);
    }
  };

  if (!open) return null;

  let lastGroup = '';
  return (
    <div className="cp-overlay" onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}>
      <div className="cp" role="dialog" aria-modal="true" aria-label="Search the portfolio">
        <div className="cp-head">
        <input
          ref={inputRef}
          className="cp-input"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={onInputKey}
          placeholder="Search projects, papers, experience"
          role="combobox"
          aria-expanded="true"
          aria-controls="cp-list"
          aria-activedescendant={results[active] ? `cp-${results[active].id}` : undefined}
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          enterKeyHint="go"
          spellCheck={false}
        />
        <button type="button" className="cp-close" aria-label="Close search" onClick={() => setOpen(false)}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>
        </button>
        </div>
        <ul id="cp-list" className="cp-list" role="listbox" ref={listRef}>
          {results.map((item, i) => {
            const header = item.group !== lastGroup;
            lastGroup = item.group;
            return (
              <li key={item.id} role="presentation">
                {header && <div className="cp-group">{item.group}</div>}
                <div
                  id={`cp-${item.id}`}
                  role="option"
                  aria-selected={i === active}
                  className={`cp-item${i === active ? ' is-active' : ''}`}
                  onMouseMove={() => setActive(i)}
                  onClick={() => go(item)}
                >
                  <span className="cp-label">{item.label}</span>
                  {item.hint && <span className="cp-hint">{item.hint}</span>}
                  {item.external && <span className="cp-ext" aria-hidden="true">↗</span>}
                </div>
              </li>
            );
          })}
          {results.length === 0 && <li className="cp-empty">No matches</li>}
        </ul>
        <div className="cp-foot" aria-hidden="true">
          <span>↑↓ move</span>
          <span>Enter open</span>
          <span>Esc close</span>
        </div>
      </div>
    </div>
  );
}
