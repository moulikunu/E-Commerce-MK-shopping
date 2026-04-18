import { Link } from "react-router-dom";
import { Star, ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";
import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { toast } from "@/hooks/use-toast";

const ProductCard = ({ product }: { product: Product }) => {
  const { addToCart } = useCart();
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    toast({ title: "Added to cart!", description: `${product.title} has been added to your cart.` });
  };

  return (
    <Link
      to={`/product/${product.id}`}
      className="block bg-card rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group h-full flex flex-col"
    >
      <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-secondary to-secondary/50">
        <motion.img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover object-center"
          loading="lazy"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />
        {discount > 0 && (
          <motion.span 
            initial={{ scale: 0, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 10 }}
            className="absolute top-3 left-3 bg-gradient-to-r from-red-500 to-orange-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg"
          >
            -{discount}% OFF
          </motion.span>
        )}
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/70 flex items-center justify-center backdrop-blur-sm">
            <span className="bg-red-500 text-white px-6 py-2 rounded-lg font-bold text-sm">Out of Stock</span>
          </div>
        )}
      </div>
      <div className="p-4 space-y-2.5 flex-1 flex flex-col">
        <p className="text-xs text-primary font-semibold uppercase tracking-wider">{product.brand}</p>
        <h3 className="font-display font-semibold text-foreground text-base leading-snug line-clamp-2 group-hover:text-primary transition-colors min-h-[3rem]">
          {product.title}
        </h3>
        <div className="flex items-center gap-1.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${i < Math.floor(product.rating) ? "fill-amber-400 text-amber-400" : "fill-gray-200 text-gray-200"}`}
            />
          ))}
          <span className="text-xs text-muted-foreground ml-1">({product.reviews.toLocaleString()})</span>
        </div>
        <div className="flex items-center justify-between pt-2 mt-auto">
          <div className="flex flex-col gap-0.5">
            <span className="font-display font-bold text-xl text-foreground">₹{product.price.toLocaleString()}</span>
            {product.originalPrice > product.price && (
              <span className="text-xs text-muted-foreground line-through">₹{product.originalPrice.toLocaleString()}</span>
            )}
          </div>
          <motion.button
            onClick={handleAddToCart}
            className="p-3 rounded-xl bg-gradient-to-r from-primary to-primary/90 text-primary-foreground hover:shadow-lg transition-all"
            aria-label="Add to cart"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <ShoppingCart className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
