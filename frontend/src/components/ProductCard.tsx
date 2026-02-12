import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { ShoppingCart } from 'lucide-react';
import type { Product } from '@/types';

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
  showActions?: boolean;
}

export const ProductCard = ({ product, onAddToCart, showActions = true }: ProductCardProps) => {
  return (
    <Card className="group overflow-hidden card-hover-lift border-0 shadow-md">
      <CardHeader className="p-0">
        <div className="aspect-[4/3] overflow-hidden bg-muted">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
          />
        </div>
      </CardHeader>
      <CardContent className="p-5">
        <div className="mb-2 flex items-start justify-between gap-2">
          <h3 className="font-semibold text-foreground leading-tight">{product.name}</h3>
          <span className="inline-flex shrink-0 items-center rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
            {product.category}
          </span>
        </div>
        <p className="text-sm text-muted-foreground">by {product.farmerName}</p>
        <div className="mt-3 flex items-end justify-between">
          <div>
            <span className="text-2xl font-extrabold tracking-tight text-primary">₹{product.price}</span>
            <span className="ml-1 text-sm text-muted-foreground">/kg</span>
          </div>
          <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
            {product.quantity} in stock
          </span>
        </div>
      </CardContent>
      {showActions && onAddToCart && (
        <CardFooter className="px-5 pb-5 pt-0">
          <Button
            className="w-full rounded-full font-semibold shadow-sm transition-all hover:shadow-md"
            onClick={() => onAddToCart(product)}
            disabled={product.quantity === 0}
          >
            <ShoppingCart className="mr-2 h-4 w-4" />
            Add to Cart
          </Button>
        </CardFooter>
      )}
    </Card>
  );
};
