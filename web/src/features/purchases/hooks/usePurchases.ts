"use client";
import { useList } from "@/lib/hooks";
import { purchaseApi } from "../services/purchaseApi";
import type { PurchaseRequest } from "../types/purchase.types";

export function usePurchases(durum?: string) {
  return useList<PurchaseRequest[]>(purchaseApi.listUrl(durum));
}
