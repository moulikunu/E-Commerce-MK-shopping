import { Link } from "react-router-dom";

const footerLinks = {
  "Shop": ["All Products", "Electronics", "Fashion", "Home & Kitchen", "Sports"],
  "Help": ["Customer Service", "Returns & Refunds", "Shipping Info", "FAQs"],
  "Company": ["About Us", "Careers", "Press", "Blog"],
};

const Footer = () => (
  <footer className="bg-card border-t border-border mt-16">
    <div className="container mx-auto py-12">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="col-span-2 md:col-span-1">
          <Link to="/" className="flex items-center gap-2 mb-4">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-display font-bold text-lg">MK</span>
            </div>
            <span className="font-display font-bold text-xl text-foreground">MK ShoppingZone</span>
          </Link>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Your one-stop destination for everything you need. Quality products, great prices.
          </p>
        </div>
        {Object.entries(footerLinks).map(([title, links]) => (
          <div key={title}>
            <h4 className="font-display font-semibold text-foreground mb-3">{title}</h4>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link}>
                  <Link
                    to="/products"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border mt-10 pt-6 text-center text-sm text-muted-foreground">
        © 2026 MK ShoppingZone. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
