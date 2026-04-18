import { Link, useLocation } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";
import { motion } from "framer-motion";

interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items?: BreadcrumbItem[];
}

const Breadcrumbs = ({ items }: BreadcrumbsProps) => {
  const location = useLocation();

  const autoCrumbs: BreadcrumbItem[] = items || (() => {
    const segments = location.pathname.split("/").filter(Boolean);
    const crumbs: BreadcrumbItem[] = [];
    segments.forEach((seg, i) => {
      const path = "/" + segments.slice(0, i + 1).join("/");
      const label = seg.charAt(0).toUpperCase() + seg.slice(1).replace(/-/g, " ");
      if (i < segments.length - 1) {
        crumbs.push({ label, to: path });
      } else {
        crumbs.push({ label });
      }
    });
    return crumbs;
  })();

  if (autoCrumbs.length === 0) return null;

  return (
    <motion.nav
      initial={{ opacity: 0, y: -5 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-1.5 text-sm mb-6 flex-wrap"
      aria-label="Breadcrumb"
    >
      <Link
        to="/"
        className="flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors"
      >
        <Home className="w-3.5 h-3.5" />
        <span>Home</span>
      </Link>
      {autoCrumbs.map((crumb, i) => (
        <span key={i} className="flex items-center gap-1.5">
          <ChevronRight className="w-3.5 h-3.5 text-muted-foreground/50" />
          {crumb.to ? (
            <Link to={crumb.to} className="text-muted-foreground hover:text-primary transition-colors">
              {crumb.label}
            </Link>
          ) : (
            <span className="text-foreground font-medium">{crumb.label}</span>
          )}
        </span>
      ))}
    </motion.nav>
  );
};

export default Breadcrumbs;
