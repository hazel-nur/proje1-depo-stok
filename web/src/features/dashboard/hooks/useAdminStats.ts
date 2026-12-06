"use client";
import { useList } from "@/lib/hooks";
import { STATS_ENDPOINT } from "../services/statsApi";
import type { AdminStats } from "../types/stats.types";

export function useAdminStats(enabled = true) {
  return useList<AdminStats>(STATS_ENDPOINT, enabled);
}
