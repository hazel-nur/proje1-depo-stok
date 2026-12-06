"use client";
import { useList } from "@/lib/hooks";
import { COUNT_ENDPOINT } from "../services/countApi";
import type { InventoryCount } from "../types/count.types";

export function useCounts() {
  return useList<InventoryCount[]>(COUNT_ENDPOINT);
}
