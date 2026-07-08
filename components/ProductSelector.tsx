"use client";

import Link from "next/link";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/components/cart-provider";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { collectionProducts, coreBundlePrice, type Colour, type Product, type PurchaseType, type Size } from "@/lib/products";
import { formatPrice } from "@/lib/utils";

export function ProductSelector({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [colour, setColour] = useState<Colour>("White");
  const [size, setSize] = useState<Size>("M");
  const [quantity, setQuantity] = useState(1);
  const [purchaseType, setPurchaseType] = useState<PurchaseType>("single");
  const [added, setAdded] = useState(false);
  const isCore = product.recommended;
  const price = purchaseType === "core-two-pack" ? coreBundlePrice : product.price;

  const selected = { productId: product.id, colour, size, quantity, purchaseType };

  function addToCart() {
    addItem(selected);
    setAdded(true);
  }

  return (
    <div className="mt-9">
      <fieldset className="mb-8">
        <legend className="mb-4 text-xs uppercase tracking-[0.16em]">Tier</legend>
        <div className="grid grid-cols-3 gap-2">
          {collectionProducts.map((option) => (
            <Link
              href={`/product/${option.slug}`}
              key={option.id}
              className={`flex min-h-16 flex-col justify-center border px-2 text-center text-xs transition-colors ${option.id === product.id ? "border-ink bg-[#f3f0eb]" : "border-mist hover:border-[#aba59d]"}`}
            >
              <span>{option.name.replace(" Tee", "")}</span>
              <span className="mt-1 text-muted">{formatPrice(option.price)}</span>
            </Link>
          ))}
        </div>
      </fieldset>
      {isCore && (
        <fieldset className="mb-8">
          <legend className="mb-4 text-xs uppercase tracking-[0.16em]">Purchase option</legend>
          <div className="grid grid-cols-2 gap-2">
            <button type="button" onClick={() => setPurchaseType("single")} className={`h-16 border px-3 text-left text-sm transition-colors ${purchaseType === "single" ? "border-ink" : "border-mist"}`}>
              Single <span className="block text-xs text-muted">{formatPrice(product.price)}</span>
            </button>
            <button type="button" onClick={() => setPurchaseType("core-two-pack")} className={`h-16 border px-3 text-left text-sm transition-colors ${purchaseType === "core-two-pack" ? "border-ink" : "border-mist"}`}>
              2-Pack <span className="block text-xs text-muted">{formatPrice(coreBundlePrice)} / Save £10</span>
            </button>
          </div>
        </fieldset>
      )}
      <fieldset className="mb-8">
        <legend className="mb-4 text-xs uppercase tracking-[0.16em]">Colour: {colour}</legend>
        <div className="flex gap-3">
          {product.colours.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={colour === option}
              onClick={() => setColour(option)}
              className={`flex h-12 min-w-28 items-center gap-3 border px-4 text-sm transition-all duration-300 ${colour === option ? "border-ink bg-[#f3f0eb]" : "border-mist hover:border-[#aba59d]"}`}
            >
              <span className={`size-4 rounded-full border ${option === "Black" ? "bg-black" : "bg-white"}`} />
              {option}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="mb-8">
        <div className="mb-4 flex justify-between text-xs uppercase tracking-[0.16em]">
          <p>Size: {size}</p>
          <Dialog>
            <DialogTrigger className="fine-link">Size guide</DialogTrigger>
            <DialogContent>
              <DialogTitle className="font-serif text-3xl">Size Guide</DialogTitle>
              <p className="mt-3 text-sm leading-7 text-muted">
                Garment measurements vary by blank. Confirm final measurements with physical samples before launch.
              </p>
              <table className="mt-8 w-full text-left text-sm">
                <thead className="border-b border-mist text-xs uppercase tracking-[0.12em] text-muted">
                  <tr><th className="pb-3">Size</th><th className="pb-3">Available</th></tr>
                </thead>
                <tbody>
                  {product.sizes.map((option) => (
                    <tr className="border-b border-mist" key={option}><td className="py-3">{option}</td><td>Launch range</td></tr>
                  ))}
                </tbody>
              </table>
            </DialogContent>
          </Dialog>
        </div>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
          {product.sizes.map((option) => (
            <button type="button" key={option} aria-pressed={size === option} onClick={() => setSize(option)} className={`h-12 border text-sm transition-all duration-300 ${size === option ? "border-ink bg-ink text-canvas" : "border-mist hover:border-[#aba59d]"}`}>
              {option}
            </button>
          ))}
        </div>
      </div>
      <div className="mb-7 flex items-center justify-between border-y border-mist py-5">
        <p className="text-xs uppercase tracking-[0.16em]">Quantity</p>
        <div className="flex items-center gap-5">
          <button type="button" aria-label="Decrease quantity" className="p-2 transition-opacity hover:opacity-45" onClick={() => setQuantity(Math.max(1, quantity - 1))}><Minus className="size-4" /></button>
          <span className="min-w-4 text-center text-sm">{quantity}</span>
          <button type="button" aria-label="Increase quantity" className="p-2 transition-opacity hover:opacity-45" onClick={() => setQuantity(quantity + 1)}><Plus className="size-4" /></button>
        </div>
      </div>
      <Button className="w-full" onClick={addToCart}>Add to cart - {formatPrice(price * quantity)}</Button>
      {/* TODO: Add a Stripe Checkout quick-buy button once payments are enabled for launch. */}
      <p className="mt-4 text-xs leading-6 text-muted">Payment is not enabled yet. Add items to the local cart for MVP testing.</p>
      {added && <p role="status" className="mt-5 text-sm text-muted">Added to cart. <Link className="fine-link ml-2" href="/cart">View cart</Link></p>}
    </div>
  );
}
