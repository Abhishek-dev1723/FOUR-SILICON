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
    <div className="min-h-[80vh] bg-slate-50 pb-16 dark:bg-[#0B0F19]">
      <DemoHeader
        title="Retail Management System"
        subtitle="Try adding items to a bill—inventory and low-stock alerts update automatically."
      />

      <div className="mx-auto mt-8 w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-[20px] border border-slate-200/80 bg-white p-5 shadow-soft-sm dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Today&apos;s Sales
            </p>
            <p className="mt-1 font-heading text-2xl font-bold text-slate-900 dark:text-white">
              ${dailySales.toFixed(2)}
            </p>
          </div>
          <div className="rounded-[20px] border border-slate-200/80 bg-white p-5 shadow-soft-sm dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Bills Generated
            </p>
            <p className="mt-1 font-heading text-2xl font-bold text-indigo-600 dark:text-indigo-400">
              {receiptCount}
            </p>
          </div>
          <div className="rounded-[20px] border border-slate-200/80 bg-white p-5 shadow-soft-sm dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Low-Stock Alerts
            </p>
            <p className="mt-1 flex items-center gap-2 font-heading text-2xl font-bold text-orange-500">
              {lowStockItems.length}
              <span className="font-body text-xs font-medium text-slate-500 dark:text-slate-400">
                items (&le; 5 left)
              </span>
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="rounded-[20px] border border-slate-200/80 bg-white p-6 shadow-soft-md lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-base font-bold text-slate-900 dark:text-white">
                Live Store Inventory
              </h2>
              <button
                type="button"
                onClick={resetDemo}
                className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-indigo-600 dark:text-slate-400"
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
                    className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-slate-200/70 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-800/50"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-heading text-sm font-semibold text-slate-900 dark:text-white">
                          {product.name}
                        </p>
                        {isLow && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-2.5 py-0.5 text-[11px] font-semibold text-orange-700 dark:bg-orange-950/60 dark:text-orange-300">
                            <AlertTriangle className="h-3 w-3" />
                            Low Stock
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        SKU: {product.sku} •{" "}
                        <span className="font-medium text-slate-700 dark:text-slate-200">
                          {product.stock} in stock
                        </span>
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="font-heading text-sm font-bold text-slate-900 dark:text-white">
                        ${product.price}
                      </span>
                      <button
                        type="button"
                        disabled={available <= 0}
                        onClick={() => addToCart(product.id)}
                        className="cursor-pointer rounded-[10px] bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 dark:disabled:bg-slate-700"
                      >
                        {available <= 0 ? "Maxed" : "+ Add to Bill"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[20px] border border-slate-200/80 bg-white p-6 shadow-soft-md lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <div className="flex items-center gap-2">
                <Receipt className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                <h2 className="font-heading text-base font-bold text-slate-900 dark:text-white">
                  Quick Counter Bill
                </h2>
              </div>

              {justCheckedOut && (
                <div className="mt-4 flex items-center gap-2 rounded-[12px] border border-emerald-200 bg-emerald-50 p-3 text-xs font-medium text-emerald-800 dark:border-emerald-800/60 dark:bg-emerald-950/60 dark:text-emerald-300">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                  Bill recorded and stock quantities updated live.
                </div>
              )}

              {Object.keys(cart).length === 0 ? (
                <p className="mt-8 rounded-[12px] border border-dashed border-slate-200 py-10 text-center text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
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
                        className="flex items-center justify-between rounded-[12px] bg-slate-50 px-3.5 py-2.5 text-sm dark:bg-slate-800/60"
                      >
                        <div>
                          <p className="font-medium text-slate-900 dark:text-white">
                            {product.name}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            ${product.price} each
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => removeFromCart(id)}
                            aria-label={`Decrease ${product.name}`}
                            className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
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
                            className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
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

            <div className="mt-6 border-t border-slate-100 pt-4 dark:border-slate-800">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-slate-600 dark:text-slate-300">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-600 dark:text-slate-300">
                  <span>Tax (8%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between pt-2 font-heading text-base font-bold text-slate-900 dark:text-white">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
              <button
                type="button"
                disabled={subtotal === 0}
                onClick={completeSale}
                className="mt-4 w-full cursor-pointer rounded-[12px] bg-indigo-600 py-3 font-heading text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 dark:disabled:bg-slate-800"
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
