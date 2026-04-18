import { Star, SlidersHorizontal, X } from "lucide-react";
import { categories, products } from "@/data/products";
import { motion } from "framer-motion";

interface FiltersProps {
  selectedCategory: string;
  setSelectedCategory: (c: string) => void;
  priceRange: [number, number];
  setPriceRange: (r: [number, number]) => void;
  minRating: number;
  setMinRating: (r: number) => void;
  isOpen: boolean;
  setIsOpen: (o: boolean) => void;
}

const SidebarFilters = ({
  selectedCategory, setSelectedCategory,
  priceRange, setPriceRange,
  minRating, setMinRating,
  isOpen, setIsOpen,
}: FiltersProps) => {
  // Calculate product counts per category
  const categoryCounts = categories.map(cat => ({
    ...cat,
    count: products.filter(p => p.category === cat.name).length
  }));

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-foreground/30 z-40 lg:hidden" 
          onClick={() => setIsOpen(false)} 
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 h-full w-72 bg-card border-r border-border z-50 p-6 overflow-y-auto transition-transform lg:static lg:translate-x-0 lg:z-auto lg:h-auto lg:rounded-xl lg:border lg:shadow-card
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <div className="flex items-center justify-between mb-6 lg:hidden">
          <div className="flex items-center gap-2 text-foreground font-display font-semibold">
            <SlidersHorizontal className="w-5 h-5" /> Filters
          </div>
          <button onClick={() => setIsOpen(false)} className="p-1 text-muted-foreground hover:text-foreground">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Category */}
        <div className="mb-6">
          <h4 className="font-display font-semibold text-foreground mb-3 text-sm">Category</h4>
          <div className="space-y-1">
            <button
              onClick={() => setSelectedCategory("")}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center justify-between ${!selectedCategory ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-secondary"}`}
            >
              <span>All Categories</span>
              <span className="text-xs opacity-70">{products.length}</span>
            </button>
            {categoryCounts.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.name)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center justify-between ${selectedCategory === cat.name ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-secondary"}`}
              >
                <span>{cat.icon} {cat.name}</span>
                <span className="text-xs opacity-70">{cat.count}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Price */}
        <div className="mb-6">
          <h4 className="font-display font-semibold text-foreground mb-3 text-sm">Price Range</h4>
          <div className="flex gap-2 mb-2">
            <input
              type="number"
              value={priceRange[0]}
              onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
              placeholder="Min"
              className="w-full px-3 py-2 rounded-lg bg-secondary border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
            <input
              type="number"
              value={priceRange[1]}
              onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
              placeholder="Max"
              className="w-full px-3 py-2 rounded-lg bg-secondary border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
          <div className="text-xs text-muted-foreground">
            ₹{priceRange[0].toLocaleString()} - ₹{priceRange[1].toLocaleString()}
          </div>
        </div>

        {/* Rating */}
        <div className="mb-6">
          <h4 className="font-display font-semibold text-foreground mb-3 text-sm">Min Rating</h4>
          <div className="space-y-1">
            {[4, 3, 2, 1].map((r) => (
              <button
                key={r}
                onClick={() => setMinRating(minRating === r ? 0 : r)}
                className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${minRating === r ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-secondary"}`}
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`w-3.5 h-3.5 ${i < r ? "fill-warning text-warning" : "text-border"}`} />
                ))}
                <span>& Up</span>
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={() => { setSelectedCategory(""); setPriceRange([0, 20000]); setMinRating(0); }}
          className="w-full py-2 text-sm text-muted-foreground hover:text-foreground transition-colors border border-border rounded-lg hover:bg-secondary"
        >
          Clear all filters
        </button>
      </aside>
    </>
  );
};

export default SidebarFilters;
