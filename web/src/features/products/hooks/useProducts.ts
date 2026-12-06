"use client";
import { useList } from "@/lib/hooks";
import { PRODUCT_ENDPOINT } from "../services/productApi";
import type { Product } from "../types/product.types";

export function useProducts(enabled = true) {
  return useList<Product[]>(PRODUCT_ENDPOINT, enabled);
}
