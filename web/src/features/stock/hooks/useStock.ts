"use client";
import { useList } from "@/lib/hooks";
import { stockApi } from "../services/stockApi";
import type { LowStockProduct, WarehouseStock } from "../types/stock.types";

export function useWarehouseStocks(warehouseId: string | undefined, enabled = true) {
  return useList<WarehouseStock[]>(stockApi.listUrl(warehouseId), enabled);
}

export function useLowStock(enabled = true) {
  return useList<LowStockProduct[]>(stockApi.lowUrl, enabled);
}
