"use client";
import { useList } from "@/lib/hooks";
import { movementApi } from "../services/movementApi";
import type { StockMovement } from "../types/movement.types";

export function useMovements(tip?: string) {
  return useList<StockMovement[]>(movementApi.listUrl(tip));
}
