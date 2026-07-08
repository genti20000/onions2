import Link from "next/link";
import { Button } from "@/components/ui/button";
import { collectionProducts } from "@/lib/products";
import { formatPrice } from "@/lib/utils";

export function PricingCards() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {collectionProducts.map((product) => (
        <article
          key={product.id}
          className={`relative flex min-h-[380px] flex-col border p-7 transition-colors duration-500 sm:p-9 ${
            product.recommended ? "border-ink bg-ink text-canvas" : "border-mist bg-canvas hover:border-[#aaa49c]"
          }`}
        >
          {product.badge && (
            <p className="absolute right-7 top-8 text-[10px] uppercase tracking-[0.2em] text-[#b6b1aa]">
              {product.badge}
            </p>
          )}
          <p className={`text-[10px] uppercase tracking-[0.22em] ${product.recommended ? "text-[#a9a39b]" : "text-muted"}`}>
            {product.blank}
          </p>
          <h3 className="mt-10 font-serif text-4xl tracking-[-0.045em]">{product.name}</h3>
          <p className="mt-4 text-2xl">{formatPrice(product.price)}</p>
          <div className={`mt-9 space-y-3 border-t pt-7 text-sm ${product.recommended ? "border-white/20 text-[#d0ccc5]" : "border-mist text-muted"}`}>
            <p>{product.gsm}</p>
            <p>{product.fit}</p>
            <p>{product.feel}</p>
          </div>
          <Button
            asChild
            variant={product.recommended ? "outline" : "default"}
            className={`mt-auto ${product.recommended ? "border-canvas text-canvas hover:bg-canvas hover:text-ink" : ""}`}
          >
            <Link href={`/product/${product.slug}`}>View {product.name}</Link>
          </Button>
        </article>
      ))}
    </div>
  );
}
