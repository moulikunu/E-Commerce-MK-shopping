import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { SlidersHorizontal, Grid3X3, List } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import SidebarFilters from "@/components/SidebarFilters";
import Breadcrumbs from "@/components/Breadcrumbs";
import PageTransition from "@/components/PageTransition";
import { products } from "@/data/products";

const ProductsPage = () => {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("search") || "";
  const categoryParam = searchParams.get("category") || "";

  const [selectedCategory, setSelectedCategory] = useState(categoryParam);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 20000]);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState("relevance");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const filtered = useMemo(() => {
    let result = [...products];

    // Search filter - improved to search in title, category, brand, and description
    if (searchQuery) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) => 
          p.title.toLowerCase().includes(q) || 
          p.category.toLowerCase().includes(q) || 
          p.brand.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }
    
    // Category filter
    if (selectedCategory) {
      result = result.filter((p) => p.category === selectedCategory);
    }
    
    // Price range filter
    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);
    
    // Rating filter
    if (minRating) {
      result = result.filter((p) => p.rating >= minRating);
    }

    // Sorting
    switch (sortBy) {
      case "price-low": 
        result.sort((a, b) => a.price - b.price); 
        break;
      case "price-high": 
        result.sort((a, b) => b.price - a.price); 
        break;
      case "rating": 
        result.sort((a, b) => b.rating - a.rating); 
        break;
      case "newest": 
        result.sort((a, b) => b.id - a.id); 
        break;
      case "popular":
        result.sort((a, b) => b.reviews - a.reviews);
        break;
    }

    return result;
  }, [searchQuery, selectedCategory, priceRange, minRating, sortBy]);

  const breadcrumbs = selectedCategory
    ? [{ label: "Products", to: "/products" }, { label: selectedCategory }]
    : [{ label: searchQuery ? `Search: "${searchQuery}"` : "All Products" }];

  return (
    <PageTransition>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <div className="container mx-auto py-6">
            <Breadcrumbs items={breadcrumbs} />

            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="font-display font-bold text-2xl text-foreground">
                  {searchQuery ? `Results for "${searchQuery}"` : selectedCategory || "All Products"}
                </h1>
                <p className="text-sm text-muted-foreground">{filtered.length} products found</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setFiltersOpen(true)}
                  className="lg:hidden flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary text-foreground text-sm font-medium"
                >
                  <SlidersHorizontal className="w-4 h-4" /> Filters
                </button>
                <div className="hidden sm:flex items-center gap-1 bg-secondary rounded-lg p-1">
                  <button onClick={() => setViewMode("grid")} className={`p-1.5 rounded-md transition-colors ${viewMode === "grid" ? "bg-card shadow-sm text-foreground" : "text-muted-foreground"}`}>
                    <Grid3X3 className="w-4 h-4" />
                  </button>
                  <button onClick={() => setViewMode("list")} className={`p-1.5 rounded-md transition-colors ${viewMode === "list" ? "bg-card shadow-sm text-foreground" : "text-muted-foreground"}`}>
                    <List className="w-4 h-4" />
                  </button>
                </div>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-2 rounded-lg bg-secondary border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                >
                  <option value="relevance">Relevance</option>
                  <option value="popular">Most Popular</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                  <option value="newest">Newest</option>
                </select>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="hidden lg:block w-64 shrink-0">
                <SidebarFilters
                  selectedCategory={selectedCategory}
                  setSelectedCategory={setSelectedCategory}
                  priceRange={priceRange}
                  setPriceRange={setPriceRange}
                  minRating={minRating}
                  setMinRating={setMinRating}
                  isOpen={filtersOpen}
                  setIsOpen={setFiltersOpen}
                />
              </div>
              <div className="lg:hidden">
                <SidebarFilters
                  selectedCategory={selectedCategory}
                  setSelectedCategory={setSelectedCategory}
                  priceRange={priceRange}
                  setPriceRange={setPriceRange}
                  minRating={minRating}
                  setMinRating={setMinRating}
                  isOpen={filtersOpen}
                  setIsOpen={setFiltersOpen}
                />
              </div>

              <div className="flex-1">
                {filtered.length === 0 ? (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center py-20"
                  >
                    <p className="text-muted-foreground text-lg mb-4">No products found matching your criteria.</p>
                    <button
                      onClick={() => {
                        setSelectedCategory("");
                        setPriceRange([0, 20000]);
                        setMinRating(0);
                      }}
                      className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity"
                    >
                      Clear Filters
                    </button>
                  </motion.div>
                ) : (
                  <div className={viewMode === "grid" ? "grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6" : "space-y-4"}>
                    {filtered.map((p, i) => (
                      <motion.div 
                        key={p.id} 
                        initial={{ opacity: 0, y: 20 }} 
                        animate={{ opacity: 1, y: 0 }} 
                        transition={{ delay: Math.min(i * 0.03, 0.5), duration: 0.3 }}
                        whileHover={{ scale: 1.02 }}
                      >
                        <ProductCard product={p} />
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </PageTransition>
  );
};

export default ProductsPage;
