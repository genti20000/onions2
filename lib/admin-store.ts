import "server-only";

import fs from "node:fs/promises";
import path from "node:path";
import { products as defaultProducts, type Product } from "@/lib/products";

const dataDir = path.join(process.cwd(), ".data");
const productsFile = path.join(dataDir, "admin-products.json");
const ordersFile = path.join(dataDir, "admin-orders.json");

export type AdminProduct = Product & {
  active: boolean;
  gelatoProductUid: string;
  gelatoTemplateId: string;
  gelatoVariantId: string;
  printArea: string;
  fulfilmentCountry: string;
  shippingProfile: string;
};

export type AdminOrder = {
  id: string;
  orderNumber: string;
  customerName: string;
  email: string;
  product: string;
  size: string;
  colour: string;
  quantity: number;
  paymentStatus: "pending" | "paid" | "refunded";
  gelatoFulfilmentStatus: "not_sent" | "sent" | "failed" | "not_connected";
  trackingUrl?: string;
  paidAt?: string;
  gelatoMessage?: string;
};

type AdminConfigFile = {
  products: AdminProduct[];
};

const defaultAdminProducts: AdminProduct[] = defaultProducts.map((product) => ({
  ...product,
  active: product.id === "freestyler-core",
  gelatoProductUid: "",
  gelatoTemplateId: "",
  gelatoVariantId: "",
  printArea: "front",
  fulfilmentCountry: "GB",
  shippingProfile: "standard-uk",
}));

const defaultOrders: AdminOrder[] = [
  {
    id: "ord_1001",
    orderNumber: "1001",
    customerName: "Sample Customer",
    email: "customer@example.com",
    product: "Signature Core Tee",
    size: "M",
    colour: "White",
    quantity: 1,
    paymentStatus: "paid",
    gelatoFulfilmentStatus: "not_connected",
    trackingUrl: "",
    paidAt: new Date().toISOString(),
  },
];

async function ensureDataDir() {
  await fs.mkdir(dataDir, { recursive: true });
}

async function readJson<T>(filePath: string, fallback: T): Promise<T> {
  try {
    const text = await fs.readFile(filePath, "utf8");
    return JSON.parse(text) as T;
  } catch {
    return fallback;
  }
}

async function writeJson(filePath: string, value: unknown) {
  await ensureDataDir();
  await fs.writeFile(filePath, `${JSON.stringify(value, null, 2)}\n`, "utf8");
}

export async function getAdminProducts() {
  const file = await readJson<AdminConfigFile>(productsFile, { products: defaultAdminProducts });
  if (!file.products?.length) {
    await saveAdminProducts(defaultAdminProducts);
    return defaultAdminProducts;
  }
  return file.products;
}

export async function saveAdminProducts(products: AdminProduct[]) {
  await writeJson(productsFile, { products });
}

export async function updateAdminProduct(productId: string, next: Partial<AdminProduct>) {
  const products = await getAdminProducts();
  const updated = products.map((product) => (product.id === productId ? { ...product, ...next } : product));
  await saveAdminProducts(updated);
  return updated.find((product) => product.id === productId) ?? null;
}

export async function getAdminOrders() {
  const orders = await readJson<AdminOrder[]>(ordersFile, defaultOrders);
  if (!orders.length) {
    await saveAdminOrders(defaultOrders);
    return defaultOrders;
  }
  return orders;
}

export async function saveAdminOrders(orders: AdminOrder[]) {
  await writeJson(ordersFile, orders);
}

export async function updateAdminOrder(orderId: string, next: Partial<AdminOrder>) {
  const orders = await getAdminOrders();
  const updated = orders.map((order) => (order.id === orderId ? { ...order, ...next } : order));
  await saveAdminOrders(updated);
  return updated.find((order) => order.id === orderId) ?? null;
}

export function isGelatoReady(product: AdminProduct) {
  return Boolean(
    product.gelatoProductUid &&
      product.gelatoTemplateId &&
      product.gelatoVariantId &&
      product.printArea &&
      product.fulfilmentCountry &&
      product.shippingProfile,
  );
}

