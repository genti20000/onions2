"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";
import { useCart } from "@/components/cart-provider";
import { Button } from "@/components/ui/button";
import { freeShippingThreshold, getProduct, getPurchaseUnitPrice } from "@/lib/products";
import { formatPrice } from "@/lib/utils";

export function CartPage() {
  const { items, updateQuantity, removeItem } = useCart();
  const subtotal = items.reduce((sum, item) => {
    const product = getProduct(item.productId);
    return product ? sum + getPurchaseUnitPrice(product, item.purchaseType) * item.quantity : sum;
  }, 0);
  const remainder = Math.max(0, freeShippingThreshold - subtotal);

  if (!items.length) {
    return (
      <section className="page-container min-h-[65vh] py-16 sm:py-24">
        <p className="eyebrow mb-6">Cart</p>
        <h1 className="font-serif text-5xl tracking-[-0.045em]">Your cart is empty.</h1>
        <Button asChild className="mt-10"><Link href="/shop">Explore Collection</Link></Button>
      </section>
    );
  }

  return (
    <section className="page-container py-12 sm:py-20">
      <p className="eyebrow mb-6">Cart</p>
      <h1 className="font-serif text-5xl tracking-[-0.045em]">Your selection.</h1>
      <div className="mt-12 grid gap-14 lg:grid-cols-[1fr_380px]">
        <div>
          {items.map((item) => {
            const product = getProduct(item.productId);
            if (!product) return null;
            return (
              <article className="flex gap-5 border-t border-mist py-6 sm:gap-8" key={`${item.productId}-${item.colour}-${item.size}-${item.purchaseType}`}>
                <div className="relative h-36 w-28 shrink-0 overflow-hidden bg-mist sm:h-44 sm:w-36">
                  <Image src={item.colour === "White" ? product.images[0].src : product.images[2].src} alt={`${product.name} in ${item.colour}`} fill sizes="144px" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex justify-between gap-3">
                    <div>
                      <h2 className="text-base">{product.name}</h2>
                      <p className="mt-2 text-sm text-muted">{item.colour} / {item.size}{item.purchaseType === "core-two-pack" ? " / 2-Pack" : ""}</p>
                      {item.purchaseType === "core-two-pack" && <p className="mt-2 text-xs text-muted">Two identical tees / Save £10</p>}
                    </div>
                    <button type="button" aria-label={`Remove ${product.name}`} onClick={() => removeItem(item)} className="self-start p-1"><X className="size-4" /></button>
                  </div>
                  <div className="flex items-end justify-between">
                    <div className="flex items-center gap-4 border border-mist px-3 py-2">
                      <button type="button" aria-label="Decrease quantity" onClick={() => updateQuantity(item, item.quantity - 1)}><Minus className="size-3" /></button>
                      <span className="text-sm">{item.quantity}</span>
                      <button type="button" aria-label="Increase quantity" onClick={() => updateQuantity(item, item.quantity + 1)}><Plus className="size-3" /></button>
                    </div>
                    <p className="text-sm">{formatPrice(getPurchaseUnitPrice(product, item.purchaseType) * item.quantity)}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <aside className="bg-[#f1efeb] p-7 sm:p-9">
          <h2 className="text-xs uppercase tracking-[0.16em]">Summary</h2>
          <div className="mt-8 flex justify-between border-b border-[#dcd8d1] pb-5 text-sm"><p>Subtotal</p><p>{formatPrice(subtotal)}</p></div>
          <p className="mt-5 text-sm leading-6 text-muted">{remainder ? `Add ${formatPrice(remainder)} for free UK standard shipping.` : "You qualify for free UK standard shipping."}</p>
          {/* TODO: Wire this button to Stripe Checkout when payments are enabled. */}
          <Button className="mt-8 w-full" disabled>Checkout coming soon</Button>
          <p className="mt-6 text-xs leading-6 text-muted">Payment is intentionally disabled for this MVP. Cart data is stored locally in your browser.</p>
        </aside>
      </div>
    </section>
  );
}
