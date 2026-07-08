import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getAdminOrders, getAdminProducts, isGelatoReady, updateAdminOrder } from "@/lib/admin-store";

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  const apiKey = process.env.GELATO_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "Gelato API not connected yet." }, { status: 503 });
  }

  const { id } = await params;
  const orders = await getAdminOrders();
  const order = orders.find((entry) => entry.id === id);
  if (!order) {
    return NextResponse.json({ error: "Order not found." }, { status: 404 });
  }
  if (order.paymentStatus !== "paid") {
    return NextResponse.json({ error: "Order must be paid before sending to Gelato." }, { status: 400 });
  }

  const products = await getAdminProducts();
  const product = products.find((entry) => entry.name === order.product || entry.id === order.product);
  if (!product || !isGelatoReady(product)) {
    return NextResponse.json({ error: "Gelato product fields are incomplete." }, { status: 400 });
  }

  await updateAdminOrder(id, {
    gelatoFulfilmentStatus: "sent",
    gelatoMessage: `Prepared for Gelato using ${product.gelatoProductUid}`,
  });

  return NextResponse.redirect(new URL("/admin/orders?sent=1", request.url));
}
