import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-card/40">
      <div className="container mx-auto px-4 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/logo.png"
                alt="Javaj Logo"
                className="h-20 w-auto object-contain"
              />
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Premium beverages crafted for those who demand the extraordinary. Energy, refreshment, and hydration — redefined.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-foreground mb-4">Our Brands</h4>
            <div className="flex flex-col gap-2">
              <Link to="/maxvolt" className="text-sm text-muted-foreground hover:text-maxvolt transition-colors">Maxvolt</Link>
              <Link to="/toopulp" className="text-sm text-muted-foreground hover:text-toopulp transition-colors">TooPulp</Link>
              <Link to="/js" className="text-sm text-muted-foreground hover:text-js transition-colors">JS</Link>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-foreground mb-4">Company</h4>
            <div className="flex flex-col gap-2">
              <Link to="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">About Us</Link>
              <Link to="/products" className="text-sm text-muted-foreground hover:text-primary transition-colors">Products</Link>
              <Link to="/distributor" className="text-sm text-muted-foreground hover:text-primary transition-colors">Become a Distributor</Link>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-foreground mb-4">Contact</h4>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              <span>info@javaj.com</span>
              <span>+1 (555) 000-0000</span>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Javaj Beverages. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
