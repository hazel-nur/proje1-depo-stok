import type { ActionRequest } from "@/lib/hooks";
import type { YeniSatinAlma } from "../types/purchase.types";

export const PURCHASE_ENDPOINT = "/purchase-requests";

export const purchaseApi = {
  listUrl: (durum?: string) => `${PURCHASE_ENDPOINT}${durum ? `?durum=${durum}` : ""}`,
  create: (data: YeniSatinAlma): ActionRequest => ({ method: "post", url: PURCHASE_ENDPOINT, data, ok: "Satın alma talebi oluşturuldu." }),
  approve: (id: string): ActionRequest => ({ method: "patch", url: `${PURCHASE_ENDPOINT}/${id}/approve`, ok: "Talep onaylandı." }),
  reject: (id: string, redNedeni?: string): ActionRequest => ({ method: "patch", url: `${PURCHASE_ENDPOINT}/${id}/reject`, data: { redNedeni }, ok: "Talep reddedildi." }),
  receive: (id: string): ActionRequest => ({ method: "patch", url: `${PURCHASE_ENDPOINT}/${id}/receive`, ok: "Teslim alındı, stok artırıldı." }),
  cancel: (id: string): ActionRequest => ({ method: "patch", url: `${PURCHASE_ENDPOINT}/${id}/cancel`, ok: "Talep iptal edildi." }),
  invalidate: [PURCHASE_ENDPOINT, "/warehouse-stocks", "/stock-movements", "/products", "/admin/stats"],
};
