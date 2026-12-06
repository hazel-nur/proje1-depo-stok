"use client";
import { useList } from "@/lib/hooks";
import { CATEGORY_ENDPOINT } from "../services/categoryApi";
import type { Category } from "../types/category.types";

export function useCategories(enabled = true) {
  return useList<Category[]>(CATEGORY_ENDPOINT, enabled);
}
