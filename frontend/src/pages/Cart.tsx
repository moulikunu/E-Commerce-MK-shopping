import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import PageTransition from "@/components/PageTransition";
import { useCart } from "@/context/CartContext";

const CartPage = () => {
  const { state, totalPrice, updateQuantity, removeFromCart } = useCart();

  if (state.items.length === 0) {
    return (
      <PageTransition>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <div className="flex-1 flex items-center justify-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-4">
              <ShoppingBag className="w-16 h-16 text-muted-foreground mx-auto" />
              <h1 className="font-display font-bold text-2xl text-foreground">Your cart is empty</h1>
              <p className="text-muted-foreground">Add some products to get started!</p>
              <Link to="/products" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-display font-semibold rounded-lg hover:opacity-90 transition-opacity">
                Continue Shopping <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
          <Footer />
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <div className="container mx-auto py-6">
            <Breadcrumbs items={[{ label: "Shopping Cart" }]} />
            <h1 className="font-display font-bold text-2xl text-foreground mb-6">Shopping Cart ({state.items.length} items)</h1>

            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-4">
                {state.items.map((item, i) => (
                  <motion.div key={item.product.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="flex gap-4 p-4 bg-card rounded-xl border border-border shadow-card">
                    <Link to={`/product/${item.product.id}`} className="w-24 h-24 rounded-lg overflow-hidden bg-secondary shrink-0">
                      <img src={item.product.image} alt={item.product.title} className="w-full h-full object-cover" />
                    </Link>
                    <div className="flex-1 min-w-0">
                      <Link to={`/product/${item.product.id}`}>
                        <h3 className="font-display font-semibold text-foreground text-sm line-clamp-2 hover:text-primary transition-colors">{item.product.title}</h3>
                      </Link>
                      <p className="text-xs text-muted-foreground mt-1">{item.product.brand}</p>
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center border border-border rounded-lg">
                          <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="p-1.5 text-foreground hover:bg-secondary transition-colors"><Minus className="w-3.5 h-3.5" /></button>
                          <span className="px-3 text-sm font-medium text-foreground border-x border-border">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="p-1.5 text-foreground hover:bg-secondary transition-colors"><Plus className="w-3.5 h-3.5" /></button>
                        </div>
                        <span className="font-display font-bold text-foreground">₹{(item.product.price * item.quantity).toFixed(2)}</span>
                      </div>
                    </div>
                    <button onClick={() => removeFromCart(item.product.id)} className="p-2 text-muted-foreground hover:text-destructive transition-colors self-start"><Trash2 className="w-4 h-4" /></button>
                  </motion.div>
                ))}
              </div>

              <div className="lg:col-span-1">
                <div className="bg-card rounded-xl border border-border shadow-card p-6 sticky top-24 space-y-4">
                  <h2 className="font-display font-semibold text-lg text-foreground">Order Summary</h2>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-muted-foreground"><span>Subtotal</span><span className="text-foreground">₹{totalPrice.toFixed(2)}</span></div>
                    <div className="flex justify-between text-muted-foreground"><span>Shipping</span><span className="text-success font-medium">Free</span></div>
                    <div className="flex justify-between text-muted-foreground"><span>Tax</span><span className="text-foreground">₹{(totalPrice * 0.08).toFixed(2)}</span></div>
                  </div>
                  <div className="border-t border-border pt-4 flex justify-between">
                    <span className="font-display font-bold text-foreground">Total</span>
                    <span className="font-display font-bold text-xl text-foreground">₹{(totalPrice * 1.08).toFixed(2)}</span>
                  </div>
                  <Link to="/checkout" className="block w-full text-center px-6 py-3 bg-primary text-primary-foreground font-display font-semibold rounded-lg hover:opacity-90 transition-opacity">Proceed to Checkout</Link>
                  <Link to="/products" className="block text-center text-sm text-primary hover:underline">Continue Shopping</Link>
                </div>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </PageTransition>
  );
};

export default CartPage;
