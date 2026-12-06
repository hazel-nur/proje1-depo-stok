"use client";
import { useList } from "@/lib/hooks";
import { SUPPLIER_ENDPOINT } from "../services/supplierApi";
import type { Supplier } from "../types/supplier.types";

export function useSuppliers(enabled = true) {
  return useList<Supplier[]>(SUPPLIER_ENDPOINT, enabled);
}
