import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { categories } from "@/data/products";

const CategorySection = () => (
  <section>
    <h2 className="font-display font-bold text-2xl text-foreground mb-6">Shop by Category</h2>
    <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
      {categories.map((cat, i) => (
        <motion.div
          key={cat.id}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.05, type: "spring", stiffness: 200 }}
          whileHover={{ scale: 1.05, y: -5 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link
            to={`/products?category=${encodeURIComponent(cat.name)}`}
            className="flex flex-col items-center gap-2 p-3 rounded-xl bg-card border border-border hover:border-primary hover:shadow-lg transition-all group"
          >
            <motion.span 
              className="text-3xl"
              whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.2 }}
              transition={{ duration: 0.5 }}
            >
              {cat.icon}
            </motion.span>
            <span className="text-xs font-medium text-foreground text-center leading-tight group-hover:text-primary transition-colors">
              {cat.name}
            </span>
          </Link>
        </motion.div>
      ))}
    </div>
  </section>
);

export default CategorySection;
