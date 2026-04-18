import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroBanner from "@/components/HeroBanner";
import CategorySection from "@/components/CategorySection";
import ProductCard from "@/components/ProductCard";
import ProductCarousel from "@/components/ProductCarousel";
import PageTransition from "@/components/PageTransition";
import { products } from "@/data/products";
import { Link } from "react-router-dom";
import { ArrowRight, TrendingUp, Sparkles, Clock } from "lucide-react";

const HomePage = () => {
  const featured = products.slice(0, 12);
  const deals = products.filter((p) => ((p.originalPrice - p.price) / p.originalPrice) > 0.3).slice(0, 12);
  const newArrivals = products.slice(-12).reverse();
  const electronics = products.filter(p => p.category === "Electronics").slice(0, 12);
  const fashion = products.filter(p => p.category === "Fashion").slice(0, 12);

  return (
    <PageTransition>
      <div className="min-h-screen flex flex-col bg-gradient-to-b from-background to-secondary/20">
        <Navbar />
        <main className="flex-1">
          <div className="container mx-auto py-8 space-y-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <HeroBanner />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <CategorySection />
            </motion.div>

            {deals.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-950/20 dark:to-orange-950/20 rounded-3xl p-6 md:p-8"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-gradient-to-r from-red-500 to-orange-500 rounded-xl">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="font-display font-bold text-3xl text-foreground">Hot Deals - Limited Time</h2>
                </div>
                <ProductCarousel products={deals} title="" autoPlay={true} interval={5000} />
              </motion.div>
            )}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-gradient-to-r from-primary to-primary/80 rounded-xl">
                  <Sparkles className="w-6 h-6 text-primary-foreground" />
                </div>
                <h2 className="font-display font-bold text-3xl text-foreground">Featured Products</h2>
                <Link to="/products" className="ml-auto text-sm text-primary font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                  View All <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {featured.map((p, i) => (
                  <motion.div 
                    key={p.id} 
                    initial={{ opacity: 0, scale: 0.9 }} 
                    animate={{ opacity: 1, scale: 1 }} 
                    transition={{ delay: i * 0.05, duration: 0.3 }}
                    whileHover={{ y: -8 }}
                  >
                    <ProductCard product={p} />
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.section 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="rounded-3xl bg-gradient-to-r from-primary via-primary/90 to-accent p-10 md:p-16 flex flex-col md:flex-row items-center gap-8 shadow-2xl relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00em0wLTEwYzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20"></div>
              <div className="flex-1 relative z-10">
                <motion.h2 
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.6, duration: 0.5 }}
                  className="font-display font-bold text-4xl md:text-5xl text-white mb-4 leading-tight"
                >
                  Free Shipping on Orders Over ₹4000
                </motion.h2>
                <motion.p 
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.7, duration: 0.5 }}
                  className="text-white/90 text-lg mb-6"
                >
                  Shop now and save on delivery. No coupon needed.
                </motion.p>
                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                >
                  <Link to="/products" className="inline-block px-8 py-4 bg-white text-gray-900 font-display font-bold rounded-xl hover:bg-gray-100 transition-colors shadow-xl text-lg">
                    Start Shopping
                  </Link>
                </motion.div>
              </div>
            </motion.section>

            {electronics.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 rounded-3xl p-6 md:p-8"
              >
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-4xl">📱</span>
                  <h2 className="font-display font-bold text-3xl text-foreground">Latest Electronics</h2>
                </div>
                <ProductCarousel products={electronics} title="" autoPlay={true} interval={6000} />
              </motion.div>
            )}

            {fashion.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.5 }}
                className="bg-gradient-to-r from-pink-50 to-purple-50 dark:from-pink-950/20 dark:to-purple-950/20 rounded-3xl p-6 md:p-8"
              >
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-4xl">👕</span>
                  <h2 className="font-display font-bold text-3xl text-foreground">Fashion Trends</h2>
                </div>
                <ProductCarousel products={fashion} title="" autoPlay={true} interval={6500} />
              </motion.div>
            )}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <h2 className="font-display font-bold text-3xl text-foreground">New Arrivals</h2>
                <Link to="/products" className="ml-auto text-sm text-primary font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                  View All <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {newArrivals.map((p, i) => (
                  <motion.div 
                    key={p.id} 
                    initial={{ opacity: 0, y: 20 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    transition={{ delay: i * 0.05, duration: 0.3 }}
                    whileHover={{ y: -8 }}
                  >
                    <ProductCard product={p} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </main>
        <Footer />
      </div>
    </PageTransition>
  );
};

export default HomePage;
