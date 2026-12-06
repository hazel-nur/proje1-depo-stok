import type { ActionRequest } from "@/lib/hooks";

// Soft delete ile silinmiş kayıtlar için ortak uçlar: /<kaynak>/deleted, /restore, /hard
// Hard delete (kalıcı silme) backend'de sadece Admin rolüne açıktır.
export const trashApi = {
  deletedUrl: (kaynak: string) => `${kaynak}/deleted`,
  restore: (kaynak: string, id: string): ActionRequest => ({ method: "patch", url: `${kaynak}/${id}/restore`, ok: "Kayıt geri alındı." }),
  hardDelete: (kaynak: string, id: string): ActionRequest => ({ method: "delete", url: `${kaynak}/${id}/hard`, ok: "Kayıt kalıcı olarak silindi." }),
  invalidate: ["/users", "/products", "/categories", "/warehouses", "/suppliers", "/transfer-requests", "/purchase-requests", "/inventory-counts", "/admin/stats", "/warehouse-stocks"],
};
