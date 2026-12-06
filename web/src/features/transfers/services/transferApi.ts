import type { ActionRequest } from "@/lib/hooks";
import type { YeniTransfer } from "../types/transfer.types";

export const TRANSFER_ENDPOINT = "/transfer-requests";

// Transfer işlemlerinin backend karşılıkları. Component sadece bunları çağırır.
export const transferApi = {
  listUrl: (durum?: string) => `${TRANSFER_ENDPOINT}${durum ? `?durum=${durum}` : ""}`,
  create: (data: YeniTransfer): ActionRequest => ({
    method: "post",
    url: TRANSFER_ENDPOINT,
    data,
    ok: "Transfer talebi açıldı. Şube Yöneticisi onayını bekliyor.",
  }),
  approve: (id: string): ActionRequest => ({ method: "patch", url: `${TRANSFER_ENDPOINT}/${id}/approve`, ok: "Talep onaylandı, stok taşındı." }),
  reject: (id: string, redNedeni?: string): ActionRequest => ({ method: "patch", url: `${TRANSFER_ENDPOINT}/${id}/reject`, data: { redNedeni }, ok: "Talep reddedildi." }),
  cancel: (id: string): ActionRequest => ({ method: "patch", url: `${TRANSFER_ENDPOINT}/${id}/cancel`, ok: "Talep iptal edildi." }),
  // Bu işlemlerden sonra yenilenmesi gereken listeler
  invalidate: [TRANSFER_ENDPOINT, "/warehouse-stocks", "/stock-movements", "/products", "/admin/stats"],
};
