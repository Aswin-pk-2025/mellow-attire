"use client";

import { CATEGORIES, BRANDS } from "@/lib/data";
import { formatPrice } from "@/lib/utils";

export interface Filters {
  categories: string[];
  genders: string[];
  brands: string[];
  sizes: string[];
  colors: string[];
  materials: string[];
  maxPrice: number;
  inStockOnly: boolean;
  minRating: number;
  onSaleOnly: boolean;
}

export const EMPTY_FILTERS: Filters = {
  categories: [],
  genders: [],
  brands: [],
  sizes: [],
  colors: [],
  materials: [],
  maxPrice: 15000,
  inStockOnly: false,
  minRating: 0,
  onSaleOnly: false,
};

const GENDERS = ["men", "women", "unisex"];
const SIZES = ["XS", "S", "M", "L", "XL", "One Size"];
const COLORS = [
  { name: "Black", hex: "#111110" },
  { name: "Ivory", hex: "#F7F4ED" },
  { name: "Beige", hex: "#E8E0D3" },
  { name: "Champagne", hex: "#B8935A" },
  { name: "Forest", hex: "#2F4A3A" },
];
const MATERIALS = ["Linen", "Wool", "Cashmere", "Silk", "Organic Cotton", "Merino Wool", "Leather"];

function toggle(list: string[], value: string): string[] {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-border py-5">
      <h3 className="mb-3 text-xs uppercase tracking-luxe text-muted-foreground">{title}</h3>
      {children}
    </div>
  );
}

function Check({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 py-1 text-sm capitalize">
      <span
        onClick={onChange}
        className={`flex h-4 w-4 items-center justify-center rounded-sm border transition-colors ${
          checked ? "border-gold bg-gold text-white" : "border-foreground/30"
        }`}
      >
        {checked && "✓"}
      </span>
      {label}
    </label>
  );
}

export function FiltersSidebar({
  filters,
  setFilters,
}: {
  filters: Filters;
  setFilters: (f: Filters) => void;
}) {
  const patch = (p: Partial<Filters>) => setFilters({ ...filters, ...p });

  return (
    <div className="text-foreground">
      <div className="flex items-center justify-between pb-2">
        <p className="font-serif text-xl">Filters</p>
        <button
          onClick={() => setFilters(EMPTY_FILTERS)}
          className="text-xs uppercase tracking-luxe text-muted-foreground hover:text-gold"
        >
          Clear all
        </button>
      </div>

      <Group title="Category">
        {CATEGORIES.map((c) => (
          <Check
            key={c.slug}
            label={c.name}
            checked={filters.categories.includes(c.slug)}
            onChange={() => patch({ categories: toggle(filters.categories, c.slug) })}
          />
        ))}
      </Group>

      <Group title="Gender">
        {GENDERS.map((g) => (
          <Check
            key={g}
            label={g}
            checked={filters.genders.includes(g)}
            onChange={() => patch({ genders: toggle(filters.genders, g) })}
          />
        ))}
      </Group>

      <Group title="Brand">
        {BRANDS.map((b) => (
          <Check
            key={b.slug}
            label={b.name}
            checked={filters.brands.includes(b.slug)}
            onChange={() => patch({ brands: toggle(filters.brands, b.slug) })}
          />
        ))}
      </Group>

      <Group title="Size">
        <div className="flex flex-wrap gap-2">
          {SIZES.map((s) => (
            <button
              key={s}
              onClick={() => patch({ sizes: toggle(filters.sizes, s) })}
              className={`min-w-[2.5rem] rounded-sm border px-2 py-1.5 text-xs transition-colors ${
                filters.sizes.includes(s)
                  ? "border-gold bg-gold text-white"
                  : "border-foreground/20 hover:border-gold"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </Group>

      <Group title="Color">
        <div className="flex flex-wrap gap-3">
          {COLORS.map((c) => (
            <button
              key={c.name}
              onClick={() => patch({ colors: toggle(filters.colors, c.name) })}
              aria-label={c.name}
              className={`h-7 w-7 rounded-full border-2 transition-transform ${
                filters.colors.includes(c.name)
                  ? "border-gold scale-110"
                  : "border-border"
              }`}
              style={{ backgroundColor: c.hex }}
            />
          ))}
        </div>
      </Group>

      <Group title="Material">
        {MATERIALS.map((m) => (
          <Check
            key={m}
            label={m}
            checked={filters.materials.includes(m)}
            onChange={() => patch({ materials: toggle(filters.materials, m) })}
          />
        ))}
      </Group>

      <Group title={`Max Price — ${formatPrice(filters.maxPrice)}`}>
        <input
          type="range"
          min={1000}
          max={15000}
          step={500}
          value={filters.maxPrice}
          onChange={(e) => patch({ maxPrice: Number(e.target.value) })}
          className="w-full accent-gold"
        />
      </Group>

      <Group title="Rating">
        {[4, 3, 2].map((r) => (
          <Check
            key={r}
            label={`${r} stars & up`}
            checked={filters.minRating === r}
            onChange={() => patch({ minRating: filters.minRating === r ? 0 : r })}
          />
        ))}
      </Group>

      <Group title="Availability & Offers">
        <Check
          label="In stock only"
          checked={filters.inStockOnly}
          onChange={() => patch({ inStockOnly: !filters.inStockOnly })}
        />
        <Check
          label="On sale"
          checked={filters.onSaleOnly}
          onChange={() => patch({ onSaleOnly: !filters.onSaleOnly })}
        />
      </Group>
    </div>
  );
}
