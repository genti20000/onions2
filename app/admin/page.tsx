import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { AdminProductForm } from "@/components/admin-product-form";
import { getAdminProducts } from "@/lib/admin-store";

export const metadata: Metadata = { title: "Admin" };

export default async function AdminPage() {
  if (!(await isAdminAuthenticated())) redirect("/admin/login");

  const savedProducts = await getAdminProducts();
  const gelatoConnected = Boolean(process.env.GELATO_API_KEY);

  return (
    <section className="page-container py-14 sm:py-20">
      <div className="flex items-end justify-between gap-6">
        <div>
          <p className="eyebrow mb-5">Admin</p>
          <h1 className="font-serif text-5xl tracking-[-0.045em]">No Onions dashboard</h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-muted">Manage products and review orders without Shopify. The public site stays untouched.</p>
        </div>
        <form action="/api/admin/logout" method="post">
          <Button type="submit" variant="outline">Sign out</Button>
        </form>
      </div>

      <div className="mt-12 grid gap-6">
        <div className="border border-mist bg-[#f5f2ed] p-6">
          <p className="text-xs uppercase tracking-[0.16em] text-muted">Default product focus</p>
          <h2 className="mt-3 font-serif text-3xl tracking-[-0.04em]">Signature Core Tee</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">The Core Tee stays the hero product: £45, white, 186 GSM, no visible logo, internal branding only.</p>
        </div>

        <div className="space-y-6">
          {savedProducts
            .slice()
            .sort((a, b) => (b.recommended ? 1 : 0) - (a.recommended ? 1 : 0))
            .map((product, index) => (
              <div key={product.id} className="border-t border-mist pt-6">
                {index === 0 && (
                  <div className="mb-4 flex items-center gap-3 text-xs uppercase tracking-[0.16em] text-muted">
                    <span>Featured first</span>
                    <span className="h-px w-10 bg-mist" />
                    <span>{product.recommended ? "Core Tee" : product.name}</span>
                  </div>
                )}
                <AdminProductForm product={product} />
              </div>
            ))}
        </div>
      </div>

      <div className="mt-16 border-t border-mist pt-10">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="eyebrow">Orders</p>
            <h2 className="mt-3 font-serif text-4xl tracking-[-0.045em]">Recent orders</h2>
          </div>
          <a href="/admin/orders" className="fine-link">Open orders page</a>
        </div>
        <p className="mt-4 text-sm leading-7 text-muted">Gelato is {gelatoConnected ? "connected" : "not connected yet"}.</p>
      </div>
    </section>
  );
}
