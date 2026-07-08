import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminOrdersTable } from "@/components/admin-orders-table";
import { Button } from "@/components/ui/button";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getAdminOrders } from "@/lib/admin-store";

export const metadata: Metadata = { title: "Admin Orders" };

export default async function AdminOrdersPage() {
  if (!(await isAdminAuthenticated())) redirect("/admin/login");

  const orders = await getAdminOrders();
  const gelatoConnected = Boolean(process.env.GELATO_API_KEY);

  return (
    <section className="page-container py-14 sm:py-20">
      <div className="flex items-end justify-between gap-6">
        <div>
          <p className="eyebrow mb-5">Orders</p>
          <h1 className="font-serif text-5xl tracking-[-0.045em]">Order dashboard</h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-muted">Track payment state, Gelato fulfilment state and tracking in one place.</p>
        </div>
        <Button asChild variant="outline"><a href="/admin">Back to admin</a></Button>
      </div>

      <div className="mt-10">
        <AdminOrdersTable orders={orders} gelatoConnected={gelatoConnected} />
      </div>
    </section>
  );
}
