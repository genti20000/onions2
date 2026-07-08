"use client";

import { Button } from "@/components/ui/button";
import type { AdminProduct } from "@/lib/admin-store";

export function AdminProductForm({ product }: { product: AdminProduct }) {
  return (
    <form action={`/api/admin/products/${product.id}`} method="post" className="grid gap-5 border border-mist bg-canvas p-6 sm:p-7">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="eyebrow">{product.recommended ? "Featured product" : "Product"}</p>
          <h2 className="mt-3 font-serif text-3xl tracking-[-0.04em]">{product.name}</h2>
        </div>
        <label className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-muted">
          <input name="active" type="checkbox" defaultChecked={product.active} className="size-4 border-mist" />
          Active
        </label>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {[
          ["name", "Product name", product.name],
          ["price", "Price (pence)", String(product.price)],
          ["gsm", "GSM", product.gsm],
          ["fit", "Fit", product.fit],
          ["fabric", "Fabric / blank", product.blank],
          ["feel", "Feel", product.feel],
          ["gelatoProductUid", "Gelato product UID", product.gelatoProductUid ?? ""],
          ["gelatoTemplateId", "Gelato template ID", product.gelatoTemplateId ?? ""],
          ["gelatoVariantId", "Gelato variant ID", product.gelatoVariantId ?? ""],
          ["printArea", "Print area", product.printArea ?? "front"],
          ["fulfilmentCountry", "Fulfilment country", product.fulfilmentCountry ?? "GB"],
          ["shippingProfile", "Shipping profile", product.shippingProfile ?? "standard-uk"],
        ].map(([name, label, value]) => (
          <label key={name} className="grid gap-2 text-sm">
            <span className="text-xs uppercase tracking-[0.16em] text-muted">{label}</span>
            <input name={name} defaultValue={value} className="border border-mist bg-[#f7f5f1] px-4 py-3 outline-none transition-colors focus:border-ink" />
          </label>
        ))}
      </div>

      <label className="grid gap-2 text-sm">
        <span className="text-xs uppercase tracking-[0.16em] text-muted">Description</span>
        <textarea name="description" defaultValue={product.description} rows={4} className="border border-mist bg-[#f7f5f1] px-4 py-3 outline-none transition-colors focus:border-ink" />
      </label>

      <label className="grid gap-2 text-sm">
        <span className="text-xs uppercase tracking-[0.16em] text-muted">Colour options</span>
        <textarea name="colours" defaultValue={product.colours.join("\n")} rows={2} className="border border-mist bg-[#f7f5f1] px-4 py-3 outline-none transition-colors focus:border-ink" />
      </label>

      <label className="grid gap-2 text-sm">
        <span className="text-xs uppercase tracking-[0.16em] text-muted">Size options</span>
        <textarea name="sizes" defaultValue={product.sizes.join("\n")} rows={2} className="border border-mist bg-[#f7f5f1] px-4 py-3 outline-none transition-colors focus:border-ink" />
      </label>

      <label className="grid gap-2 text-sm">
        <span className="text-xs uppercase tracking-[0.16em] text-muted">Product image URLs</span>
        <textarea name="images" defaultValue={product.images.map((image: { src: string }) => image.src).join("\n")} rows={3} className="border border-mist bg-[#f7f5f1] px-4 py-3 outline-none transition-colors focus:border-ink" />
      </label>

      <Button type="submit" className="justify-self-start">Save product</Button>
    </form>
  );
}
