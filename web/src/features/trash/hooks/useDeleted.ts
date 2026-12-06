"use client";
import { useList } from "@/lib/hooks";
import { trashApi } from "../services/trashApi";

export function useDeleted(kaynak: string, enabled = true) {
  return useList<any[]>(trashApi.deletedUrl(kaynak), enabled);
}
