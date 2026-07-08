"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/components/cart-provider";
import { Button } from "@/components/ui/button";
import { freeShippingThreshold, getProduct, getPurchaseUnitPrice } from "@/lib/products";
import { formatPrice } from "@/lib/utils";

export function CartDrawer() {
  const [open, setOpen] = useState(false);
  const { items, count, updateQuantity, removeItem } = useCart();
  const subtotal = items.reduce((sum, item) => {
    const product = getProduct(item.productId);
    return product ? sum + getPurchaseUnitPrice(product, item.purchaseType) * item.quantity : sum;
  }, 0);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} aria-label={`Open cart with ${count} items`} className="flex items-center gap-2 p-2 text-xs">
        <ShoppingBag className="size-[18px]" /><span>{count}</span>
      </button>
      {open && (
        <div className="fixed inset-0 z-50">
          <button type="button" className="absolute inset-0 bg-black/30" aria-label="Close cart" onClick={() => setOpen(false)} />
          <aside role="dialog" aria-modal="true" aria-label="Shopping cart" className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-canvas shadow-2xl">
            <div className="flex items-center justify-between border-b border-mist px-6 py-6">
              <p className="text-xs uppercase tracking-[0.2em]">Cart / {count}</p>
              <button type="button" aria-label="Close cart" className="p-2" onClick={() => setOpen(false)}><X className="size-4" /></button>
            </div>
            <div className="flex-1 overflow-y-auto px-6">
              {!items.length && <p className="py-16 text-center text-sm text-muted">Your cart is empty.</p>}
              {items.map((item) => {
                const product = getProduct(item.productId);
                if (!product) return null;
                return (
                  <article className="flex gap-4 border-b border-mist py-6" key={`${item.productId}-${item.colour}-${item.size}-${item.purchaseType}`}>
                    <div className="relative h-28 w-24 shrink-0 overflow-hidden bg-mist">
                      <Image src={item.colour === "Black" ? product.images[2].src : product.images[0].src} alt={product.name} fill sizes="96px" className="object-cover" />
                    </div>
                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex justify-between gap-3">
                        <div><h2 className="text-sm">{product.name}</h2><p className="mt-2 text-xs text-muted">{item.colour} / {item.size}{item.purchaseType === "core-two-pack" ? " / 2-Pack" : ""}</p></div>
                        <button type="button" aria-label={`Remove ${product.name}`} onClick={() => removeItem(item)}><X className="size-3" /></button>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 text-xs">
                          <button type="button" aria-label="Decrease quantity" onClick={() => updateQuantity(item, item.quantity - 1)}><Minus className="size-3" /></button>
                          {item.quantity}
                          <button type="button" aria-label="Increase quantity" onClick={() => updateQuantity(item, item.quantity + 1)}><Plus className="size-3" /></button>
                        </div>
                        <p className="text-sm">{formatPrice(getPurchaseUnitPrice(product, item.purchaseType) * item.quantity)}</p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
            {!!items.length && (
              <div className="border-t border-mist p-6">
                <div className="flex justify-between text-sm"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
                <p className="mt-4 text-xs leading-6 text-muted">
                  {subtotal >= freeShippingThreshold ? "Complimentary UK standard shipping applied." : `${formatPrice(freeShippingThreshold - subtotal)} away from complimentary shipping.`}
                </p>
                <Button asChild className="mt-6 w-full"><Link href="/cart" onClick={() => setOpen(false)}>View cart</Link></Button>
              </div>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
