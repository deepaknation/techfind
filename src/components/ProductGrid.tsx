import { Product } from "@/data/products";
import ProductCard from "./ProductCard";
import { Package } from "lucide-react";

interface ProductGridProps {
  products: Product[];
  isFiltered: boolean;
}

const ProductGrid = ({ products, isFiltered }: ProductGridProps) => {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <Package className="w-16 h-16 text-muted-foreground/50 mb-4" />
        <h3 className="text-xl font-semibold text-foreground mb-2">No products found</h3>
        <p className="text-muted-foreground">Try adjusting your search criteria</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {isFiltered ? (
            <span>Showing <strong className="text-foreground">{products.length}</strong> recommended products</span>
          ) : (
            <span>Showing all <strong className="text-foreground">{products.length}</strong> products</span>
          )}
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;
