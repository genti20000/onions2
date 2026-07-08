import type { Metadata } from "next";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Admin Login" };

export default function AdminLoginPage() {
  return (
    <section className="page-container flex min-h-[70vh] items-center justify-center py-16">
      <form action="/api/admin/login" method="post" className="w-full max-w-md border border-mist bg-canvas p-8 sm:p-10">
        <p className="eyebrow mb-6">Admin</p>
        <h1 className="font-serif text-4xl tracking-[-0.045em]">Sign in</h1>
        <p className="mt-4 text-sm leading-7 text-muted">Enter the admin password to manage products and orders.</p>
        <label className="mt-8 block text-xs uppercase tracking-[0.16em] text-muted" htmlFor="password">Password</label>
        <input id="password" name="password" type="password" autoComplete="current-password" className="mt-3 w-full border border-mist bg-[#f7f5f1] px-4 py-3 text-sm outline-none transition-colors focus:border-ink" />
        <Button className="mt-8 w-full" type="submit">Enter admin</Button>
        <p className="mt-4 text-xs text-muted">Server-side cookie auth. `ADMIN_PASSWORD` is never exposed to the browser.</p>
      </form>
    </section>
  );
}
