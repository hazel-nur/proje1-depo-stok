"use client";
import { useList } from "@/lib/hooks";
import { WAREHOUSE_ENDPOINT } from "../services/warehouseApi";
import type { Warehouse } from "../types/warehouse.types";

export function useWarehouses(enabled = true) {
  return useList<Warehouse[]>(WAREHOUSE_ENDPOINT, enabled);
}
