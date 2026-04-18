import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Star, ShoppingCart, Heart, Truck, Shield, RotateCcw } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import PageTransition from "@/components/PageTransition";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { toast } from "@/hooks/use-toast";

const ProductDetailPage = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));
  const { addToCart } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-display text-2xl font-bold text-foreground mb-2">Product not found</h1>
            <Link to="/products" className="text-primary hover:underline">Browse products</Link>
          </div>
        </div>
      </div>
    );
  }

  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAdd = async () => {
    for (let i = 0; i < quantity; i++) {
      await addToCart(product);
    }
    toast({ title: "Added to cart!", description: `${quantity}x ${product.title}` });
  };

  return (
    <PageTransition>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <div className="container mx-auto py-6">
            <Breadcrumbs items={[
              { label: "Products", to: "/products" },
              { label: product.category, to: `/products?category=${encodeURIComponent(product.category)}` },
              { label: product.title },
            ]} />

            <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                <div className="rounded-xl overflow-hidden bg-secondary aspect-square mb-4">
                  <img src={product.images[selectedImage]} alt={product.title} className="w-full h-full object-cover" />
                </div>
                {product.images.length > 1 && (
                  <div className="flex gap-3">
                    {product.images.map((img, i) => (
                      <button key={i} onClick={() => setSelectedImage(i)} className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${i === selectedImage ? "border-primary" : "border-border"}`}>
                        <img src={img} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </motion.div>

              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-5">
                <div>
                  <p className="text-sm text-primary font-medium mb-1">{product.brand}</p>
                  <h1 className="font-display font-bold text-2xl md:text-3xl text-foreground">{product.title}</h1>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? "fill-warning text-warning" : "text-border"}`} />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">{product.rating} ({product.reviews.toLocaleString()} reviews)</span>
                </div>
                <div className="flex items-baseline gap-3">
                  <span className="font-display font-bold text-3xl text-foreground">₹{product.price}</span>
                  {product.originalPrice > product.price && (
                    <>
                      <span className="text-lg text-muted-foreground line-through">₹{product.originalPrice}</span>
                      <span className="text-sm font-semibold text-accent bg-accent/10 px-2 py-0.5 rounded">-{discount}%</span>
                    </>
                  )}
                </div>
                <p className="text-muted-foreground leading-relaxed">{product.description}</p>
                <div className="flex items-center gap-3">
                  <div className="flex items-center border border-border rounded-lg">
                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-3 py-2 text-foreground hover:bg-secondary transition-colors">−</button>
                    <span className="px-4 py-2 font-medium text-foreground border-x border-border">{quantity}</span>
                    <button onClick={() => setQuantity(quantity + 1)} className="px-3 py-2 text-foreground hover:bg-secondary transition-colors">+</button>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleAdd}
                    className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-display font-semibold rounded-lg hover:opacity-90 transition-opacity"
                  >
                    <ShoppingCart className="w-5 h-5" /> Add to Cart
                  </motion.button>
                  <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="p-3 rounded-lg border border-border text-muted-foreground hover:text-accent hover:border-accent transition-colors">
                    <Heart className="w-5 h-5" />
                  </motion.button>
                </div>
                <div className="grid grid-cols-3 gap-3 pt-4 border-t border-border">
                  {[
                    { icon: Truck, label: "Free Shipping" },
                    { icon: Shield, label: "2 Year Warranty" },
                    { icon: RotateCcw, label: "30-Day Returns" },
                  ].map(({ icon: Icon, label }) => (
                    <div key={label} className="flex flex-col items-center gap-1 p-3 rounded-lg bg-secondary text-center">
                      <Icon className="w-5 h-5 text-primary" />
                      <span className="text-xs font-medium text-foreground">{label}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {related.length > 0 && (
              <section className="mt-16">
                <h2 className="font-display font-bold text-2xl text-foreground mb-6">You might also like</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                  {related.map((p) => <ProductCard key={p.id} product={p} />)}
                </div>
              </section>
            )}
          </div>
        </main>
        <Footer />
      </div>
    </PageTransition>
  );
};

export default ProductDetailPage;
