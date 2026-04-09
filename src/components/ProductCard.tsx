import { Link } from "react-router-dom";
import type { Product } from "@/data/products";

const brandStyles = {
  maxvolt: "hover:shadow-[0_0_30px_hsl(120_100%_50%/0.3)] border-maxvolt/20",
  toopulp: "hover:shadow-[0_0_30px_hsl(30_100%_55%/0.3)] border-toopulp/20",
  js: "hover:shadow-[0_0_30px_hsl(200_100%_55%/0.3)] border-js/20",
};

const brandTextStyles = {
  maxvolt: "text-maxvolt",
  toopulp: "text-toopulp",
  js: "text-js",
};

const ProductCard = ({ product }: { product: Product }) => {
  return (
    <Link
      to={`/${product.brand}`}
      className={`group glass rounded-xl overflow-hidden hover-lift cursor-pointer border ${brandStyles[product.brand]}`}
    >
      <div className="relative overflow-hidden bg-secondary/30 p-6 flex items-center justify-center h-64">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          width={300}
          height={400}
          className="h-48 w-auto object-contain transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3"
        />
      </div>
      <div className="p-5">
        <span className={`text-xs font-semibold uppercase tracking-wider ${brandTextStyles[product.brand]}`}>
          {product.brand}
        </span>
        <h3 className="font-heading font-bold text-foreground text-lg mt-1">{product.name}</h3>
        <p className="text-sm text-muted-foreground mt-1">{product.flavor}</p>
        <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{product.description}</p>
      </div>
    </Link>
  );
};

export default ProductCard;
