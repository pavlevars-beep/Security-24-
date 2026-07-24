import type { ReactNode } from 'react';
import { Plus, X, ArrowUp, ArrowDown } from 'lucide-react';

interface RowListEditorProps<T> {
  label: string;
  items: T[];
  onChange: (next: T[]) => void;
  makeEmpty: () => T;
  renderRow: (item: T, update: (patch: Partial<T>) => void) => ReactNode;
  addLabel?: string;
  /** Prikazuje strelice gore/dole — redosled ovde određuje redosled prikaza svuda na sajtu (npr. koje su stavke istaknute na kartici). */
  reorderable?: boolean;
}

/** Generički editor za liste objekata (facts, inclusions, tiers, add-ons...). */
export default function RowListEditor<T>({ label, items, onChange, makeEmpty, renderRow, addLabel = 'Dodaj', reorderable = false }: RowListEditorProps<T>) {
  function move(index: number, dir: -1 | 1) {
    const target = index + dir;
    if (target < 0 || target >= items.length) return;
    const next = [...items];
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  }

  return (
    <div>
      <span className="mb-1.5 block text-sm font-medium text-ink">{label}</span>
      <div className="space-y-2">
        {items.map((item, index) => (
          <div key={index} className="flex items-start gap-2 rounded-lg border border-ink/10 p-2.5">
            <div className="flex-1">
              {renderRow(item, (patch) => {
                const next = items.map((existing, i) => (i === index ? { ...existing, ...patch } : existing));
                onChange(next);
              })}
            </div>
            {reorderable && (
              <div className="flex flex-none flex-col gap-1">
                <button type="button" onClick={() => move(index, -1)} disabled={index === 0} aria-label="Pomeri gore" className="flex h-7 w-7 items-center justify-center rounded text-ink-soft hover:bg-cream disabled:opacity-30">
                  <ArrowUp size={13} aria-hidden="true" />
                </button>
                <button type="button" onClick={() => move(index, 1)} disabled={index === items.length - 1} aria-label="Pomeri dole" className="flex h-7 w-7 items-center justify-center rounded text-ink-soft hover:bg-cream disabled:opacity-30">
                  <ArrowDown size={13} aria-hidden="true" />
                </button>
              </div>
            )}
            <button
              type="button"
              onClick={() => onChange(items.filter((_, i) => i !== index))}
              aria-label="Ukloni stavku"
              className="flex h-8 w-8 flex-none items-center justify-center rounded-lg text-ink-soft hover:bg-terracotta/10 hover:text-terracotta"
            >
              <X size={15} aria-hidden="true" />
            </button>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={() => onChange([...items, makeEmpty()])}
        className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-forest hover:underline"
      >
        <Plus size={14} aria-hidden="true" /> {addLabel}
      </button>
    </div>
  );
}
