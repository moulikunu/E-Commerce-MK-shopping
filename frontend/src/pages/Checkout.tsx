import { useState } from "react";
import { motion } from "framer-motion";
import { CreditCard, Lock } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import PageTransition from "@/components/PageTransition";
import { useCart } from "@/context/CartContext";
import { toast } from "@/hooks/use-toast";

const CheckoutPage = () => {
  const { totalPrice, clearCart } = useCart();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(async () => {
      await clearCart();
      setLoading(false);
      toast({ title: "Order placed! 🎉", description: "Thank you for your purchase." });
    }, 1500);
  };

  return (
    <PageTransition>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <div className="container mx-auto py-6 max-w-3xl">
            <Breadcrumbs items={[{ label: "Cart", to: "/cart" }, { label: "Checkout" }]} />
            <h1 className="font-display font-bold text-2xl text-foreground mb-8">Checkout</h1>

            <form onSubmit={handleSubmit} className="space-y-8">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-card rounded-xl border border-border shadow-card p-6">
                <h2 className="font-display font-semibold text-lg text-foreground mb-4">Shipping Information</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { label: "First Name", placeholder: "mouli", type: "text" },
                    { label: "Last Name", placeholder: "kunu", type: "text" },
                    { label: "Email", placeholder: "mouli@example.com", type: "email", full: true },
                    { label: "Phone", placeholder: "+1 (555) 000-0000", type: "tel" },
                    { label: "Address", placeholder: "123 Main Street", type: "text", full: true },
                    { label: "City", placeholder: "palasa", type: "text" },
                    { label: "ZIP Code", placeholder: "10001", type: "text" },
                  ].map((field) => (
                    <div key={field.label} className={field.full ? "sm:col-span-2" : ""}>
                      <label className="block text-sm font-medium text-foreground mb-1.5">{field.label}</label>
                      <input type={field.type} placeholder={field.placeholder} required className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all" />
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-card rounded-xl border border-border shadow-card p-6">
                <div className="flex items-center gap-2 mb-4">
                  <CreditCard className="w-5 h-5 text-primary" />
                  <h2 className="font-display font-semibold text-lg text-foreground">Payment Details</h2>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">Card Number</label>
                    <input type="text" placeholder="4242 4242 4242 4242" required className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">Expiry</label>
                      <input type="text" placeholder="MM/YY" required className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">CVV</label>
                      <input type="text" placeholder="123" required className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30" />
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-card rounded-xl border border-border shadow-card p-6">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-display font-semibold text-lg text-foreground">Total</span>
                  <span className="font-display font-bold text-2xl text-foreground">₹{(totalPrice * 1.08).toFixed(2)}</span>
                </div>
                <button type="submit" disabled={loading} className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-primary text-primary-foreground font-display font-semibold rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50">
                  <Lock className="w-4 h-4" />
                  {loading ? "Processing..." : "Place Order"}
                </button>
                <p className="text-xs text-muted-foreground text-center mt-3">Your payment info is encrypted and secure.</p>
              </motion.div>
            </form>
          </div>
        </main>
        <Footer />
      </div>
    </PageTransition>
  );
};

export default CheckoutPage;
