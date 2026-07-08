"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

type Order = {
  id: string;
  orderNumber: string;
  customerName: string;
  email: string;
  product: string;
  size: string;
  colour: string;
  quantity: number;
  paymentStatus: string;
  gelatoFulfilmentStatus: string;
  trackingUrl?: string;
  gelatoMessage?: string;
};

export function AdminOrdersTable({ orders, gelatoConnected }: { orders: Order[]; gelatoConnected: boolean }) {
  const [pendingId, setPendingId] = useState<string | null>(null);

  async function sendToGelato(orderId: string) {
    setPendingId(orderId);
    await fetch(`/api/admin/orders/${orderId}/send-gelato`, { method: "POST" });
    window.location.reload();
  }

  return (
    <div className="overflow-x-auto border border-mist bg-canvas">
      <table className="min-w-[1060px] w-full text-left text-sm">
        <thead className="border-b border-mist bg-[#f5f2ed] text-xs uppercase tracking-[0.16em] text-muted">
          <tr>
            <th className="px-5 py-4">Order #</th>
            <th className="px-5 py-4">Customer</th>
            <th className="px-5 py-4">Email</th>
            <th className="px-5 py-4">Product</th>
            <th className="px-5 py-4">Size</th>
            <th className="px-5 py-4">Colour</th>
            <th className="px-5 py-4">Qty</th>
            <th className="px-5 py-4">Payment</th>
            <th className="px-5 py-4">Gelato</th>
            <th className="px-5 py-4">Tracking</th>
            <th className="px-5 py-4">Action</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => {
            const canSend = gelatoConnected && order.paymentStatus === "paid" && order.gelatoFulfilmentStatus !== "sent";
            return (
              <tr key={order.id} className="border-b border-mist align-top">
                <td className="px-5 py-4 font-medium">{order.orderNumber}</td>
                <td className="px-5 py-4">{order.customerName}</td>
                <td className="px-5 py-4">{order.email}</td>
                <td className="px-5 py-4">{order.product}</td>
                <td className="px-5 py-4">{order.size}</td>
                <td className="px-5 py-4">{order.colour}</td>
                <td className="px-5 py-4">{order.quantity}</td>
                <td className="px-5 py-4">{order.paymentStatus}</td>
                <td className="px-5 py-4">{order.gelatoFulfilmentStatus}</td>
                <td className="px-5 py-4">{order.trackingUrl ? <a href={order.trackingUrl} className="fine-link">View</a> : "—"}</td>
                <td className="px-5 py-4">
                  {gelatoConnected ? (
                    <Button type="button" size="sm" disabled={!canSend || pendingId === order.id} onClick={() => sendToGelato(order.id)}>
                      {pendingId === order.id ? "Sending..." : "Send to Gelato"}
                    </Button>
                  ) : (
                    <p className="text-xs text-muted">Gelato API not connected yet.</p>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

