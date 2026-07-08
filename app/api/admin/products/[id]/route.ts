import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { updateAdminProduct } from "@/lib/admin-store";

function splitLines(value: string) {
  return value
    .split(/[\n,]/)
    .map((entry) => entry.trim())
    .filter(Boolean);
}

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  const { id } = await params;
  const form = await request.formData();
  const product = await updateAdminProduct(id, {
    name: String(form.get("name") ?? ""),
    price: Number(form.get("price") ?? 0),
    description: String(form.get("description") ?? ""),
    gsm: String(form.get("gsm") ?? ""),
    fit: String(form.get("fit") ?? ""),
    feel: String(form.get("feel") ?? ""),
    blank: String(form.get("fabric") ?? ""),
    colours: splitLines(String(form.get("colours") ?? "")) as never,
    sizes: splitLines(String(form.get("sizes") ?? "")) as never,
    images: splitLines(String(form.get("images") ?? "")).map((src, index) => ({ src, alt: `${String(form.get("name") ?? "")} image ${index + 1}` })),
    active: form.get("active") === "on",
    gelatoProductUid: String(form.get("gelatoProductUid") ?? ""),
    gelatoTemplateId: String(form.get("gelatoTemplateId") ?? ""),
    gelatoVariantId: String(form.get("gelatoVariantId") ?? ""),
    printArea: String(form.get("printArea") ?? ""),
    fulfilmentCountry: String(form.get("fulfilmentCountry") ?? ""),
    shippingProfile: String(form.get("shippingProfile") ?? ""),
  });

  const response = NextResponse.redirect(new URL("/admin?updated=1", request.url));
  response.headers.set("X-Admin-Product", product?.id ?? id);
  return response;
}
