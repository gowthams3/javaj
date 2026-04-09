import { useState } from "react";
import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import ScrollAnimator from "@/components/ScrollAnimator";
import { products, type Brand } from "@/data/products";

type Filter = "all" | Brand;

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "All Products" },
  { value: "maxvolt", label: "Maxvolt" },
  { value: "toopulp", label: "TooPulp" },
  { value: "js", label: "JS" },
];

const filterStyles: Record<Filter, string> = {
  all: "bg-primary text-primary-foreground",
  maxvolt: "bg-maxvolt/20 text-maxvolt border-maxvolt/40",
  toopulp: "bg-toopulp/20 text-toopulp border-toopulp/40",
  js: "bg-js/20 text-js border-js/40",
};

const Products = () => {
  const [activeFilter, setActiveFilter] = useState<Filter>("all");

  const filtered = activeFilter === "all"
    ? products
    : products.filter((p) => p.brand === activeFilter);

  return (
    <Layout>
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <ScrollAnimator>
            <div className="text-center mb-12">
              <h1 className="text-4xl lg:text-6xl font-heading font-bold text-foreground">
                Our <span className="text-gradient-red">Products</span>
              </h1>
              <p className="text-muted-foreground mt-4 max-w-2xl mx-auto text-lg">
                Discover our complete range of premium beverages.
              </p>
            </div>
          </ScrollAnimator>

          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {filters.map((f) => (
              <button
                key={f.value}
                onClick={() => setActiveFilter(f.value)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold border transition-all duration-300 ${
                  activeFilter === f.value
                    ? filterStyles[f.value]
                    : "border-border text-muted-foreground hover:border-foreground/30"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filtered.map((product, i) => (
              <ScrollAnimator key={product.id} delay={i * 0.1}>
                <ProductCard product={product} />
              </ScrollAnimator>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Products;
