"use client";
import { useList } from "@/lib/hooks";
import { transferApi } from "../services/transferApi";
import type { TransferRequest } from "../types/transfer.types";

export function useTransfers(durum?: string) {
  return useList<TransferRequest[]>(transferApi.listUrl(durum));
}
