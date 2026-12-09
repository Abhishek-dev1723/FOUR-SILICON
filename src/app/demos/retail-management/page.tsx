"use client";

import React, { useState } from "react";
import { AlertTriangle, CheckCircle2, Minus, Plus, Receipt, RotateCcw } from "lucide-react";
import { DemoHeader } from "@/components/DemoHeader";

interface Product {
  id: string;
  name: string;
  sku: string;
  price: number;
  stock: number;
}

const INITIAL_PRODUCTS: Product[] = [
  { id: "1", name: "Cotton Crew Tee", sku: "APP-101", price: 24, stock: 18 },
  { id: "2", name: "Canvas Tote Bag", sku: "ACC-204", price: 18, stock: 6 },
  { id: "3", name: "Insulated Flask", sku: "HOM-309", price: 32, stock: 4 },
  { id: "4", name: "Leather Cardholder", sku: "ACC-412", price: 40, stock: 11 },
];

export default function RetailManagementDemoPage() {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [dailySales, setDailySales] = useState<number>(420);
  const [receiptCount, setReceiptCount] = useState<number>(11);
  const [justCheckedOut, setJustCheckedOut] = useState<boolean>(false);

  const addToCart = (id: string) => {
    const prod = products.find((p) => p.id === id);
    if (!prod) return;
    const currentQty = cart[id] || 0;
    if (currentQty >= prod.stock) return;
    setJustCheckedOut(false);
    setCart((prev) => ({ ...prev, [id]: currentQty + 1 }));
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => {
      const next = { ...prev };
      if (!next[id]) return prev;
      if (next[id] <= 1) delete next[id];
      else next[id] -= 1;
      return next;
    });
  };

  const subtotal = Object.entries(cart).reduce((sum, [id, qty]) => {
    const prod = products.find((p) => p.id === id);
    return sum + (prod ? prod.price * qty : 0);
  }, 0);

  const tax = Number((subtotal * 0.08).toFixed(2));
  const total = Number((subtotal + tax).toFixed(2));

  const completeSale = () => {
    if (subtotal === 0) return;
    setProducts((prev) =>
      prev.map((p) => ({
        ...p,
        stock: Math.max(0, p.stock - (cart[p.id] || 0)),
      }))
    );
    setDailySales((prev) => Number((prev + total).toFixed(2)));
    setReceiptCount((prev) => prev + 1);
    setCart({});
    setJustCheckedOut(true);
  };

  const resetDemo = () => {
    setProducts(INITIAL_PRODUCTS);
    setCart({});
    setDailySales(420);
    setReceiptCount(11);
    setJustCheckedOut(false);
  };

  const lowStockItems = products.filter((p) => p.stock <= 5);

  return (
    <div className="min-h-[80vh] bg-[#FAFAFA] pb-16">
      <DemoHeader
        title="Retail Management System"
        subtitle="Try adding items to a bill—inventory and low-stock alerts update automatically."
      />

      <div className="mx-auto mt-8 max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Metrics */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-sm border border-zinc-200 bg-white p-5">
            <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500">
              Today&apos;s Sales
            </p>
            <p className="mt-1 text-2xl font-bold text-zinc-950">
              ${dailySales.toFixed(2)}
            </p>
          </div>
          <div className="rounded-sm border border-zinc-200 bg-white p-5">
            <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500">
              Bills Generated
            </p>
            <p className="mt-1 text-2xl font-bold text-zinc-950">
              {receiptCount}
            </p>
          </div>
          <div className="rounded-sm border border-zinc-200 bg-white p-5">
            <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500">
              Low-Stock Alerts
            </p>
            <p className="mt-1 flex items-center gap-2 text-2xl font-bold text-amber-700">
              {lowStockItems.length}
              <span className="font-sans text-xs font-medium text-zinc-500">
                items (&le; 5 left)
              </span>
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Inventory Catalog */}
          <div className="rounded-sm border border-zinc-200 bg-white p-6 lg:col-span-7">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-zinc-950">
                Live Store Inventory
              </h2>
              <button
                type="button"
                onClick={resetDemo}
                className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-zinc-500 hover:text-zinc-950"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Demo
              </button>
            </div>

            <div className="mt-4 space-y-3">
              {products.map((product) => {
                const inCart = cart[product.id] || 0;
                const available = product.stock - inCart;
                const isLow = product.stock <= 5;
                return (
                  <div
                    key={product.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-sm border border-zinc-200 p-4"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold text-zinc-950">
                          {product.name}
                        </p>
                        {isLow && (
                          <span className="inline-flex items-center gap-1 border border-amber-200 bg-amber-50 px-2 py-0.5 font-mono text-[10px] font-medium text-amber-800">
                            <AlertTriangle className="h-3 w-3" />
                            LOW STOCK
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 font-mono text-[11px] text-zinc-500">
                        SKU: {product.sku} •{" "}
                        <span className="font-medium text-zinc-800">
                          {product.stock} in stock
                        </span>
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm font-bold text-zinc-950">
                        ${product.price}
                      </span>
                      <button
                        type="button"
                        disabled={available <= 0}
                        onClick={() => addToCart(product.id)}
                        className="rounded-sm bg-[#111214] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:bg-zinc-200 disabled:text-zinc-400"
                      >
                        {available <= 0 ? "Maxed" : "+ Add to Bill"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Counter Checkout */}
          <div className="flex flex-col justify-between rounded-sm border border-zinc-200 bg-white p-6 lg:col-span-5">
            <div>
              <div className="flex items-center gap-2">
                <Receipt className="h-4 w-4 text-zinc-950" />
                <h2 className="text-base font-bold text-zinc-950">
                  Quick Counter Bill
                </h2>
              </div>

              {justCheckedOut && (
                <div className="mt-4 flex items-center gap-2 border border-emerald-200 bg-emerald-50 p-3 text-xs font-medium text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  Bill recorded and stock quantities updated live.
                </div>
              )}

              {Object.keys(cart).length === 0 ? (
                <p className="mt-8 border border-dashed border-zinc-300 py-10 text-center text-sm text-zinc-500">
                  Select products on the left to build an invoice.
                </p>
              ) : (
                <div className="mt-4 space-y-2.5">
                  {Object.entries(cart).map(([id, qty]) => {
                    const product = products.find((p) => p.id === id);
                    if (!product) return null;
                    return (
                      <div
                        key={id}
                        className="flex items-center justify-between border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-sm"
                      >
                        <div>
                          <p className="font-medium text-zinc-950">
                            {product.name}
                          </p>
                          <p className="font-mono text-xs text-zinc-500">
                            ${product.price} each
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => removeFromCart(id)}
                            aria-label={`Decrease ${product.name}`}
                            className="inline-flex h-6 w-6 items-center justify-center border border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-100"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-5 text-center font-mono text-xs font-semibold">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => addToCart(id)}
                            aria-label={`Increase ${product.name}`}
                            className="inline-flex h-6 w-6 items-center justify-center border border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-100"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="mt-6 border-t border-zinc-200 pt-4">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-zinc-600">
                  <span>Subtotal</span>
                  <span className="font-mono">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-zinc-600">
                  <span>Tax (8%)</span>
                  <span className="font-mono">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between pt-2 text-base font-bold text-zinc-950">
                  <span>Total</span>
                  <span className="font-mono">${total.toFixed(2)}</span>
                </div>
              </div>
              <button
                type="button"
                disabled={subtotal === 0}
                onClick={completeSale}
                className="mt-4 w-full rounded-sm bg-[#111214] py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:bg-zinc-200 disabled:text-zinc-400"
              >
                Complete Sale &amp; Update Stock
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
