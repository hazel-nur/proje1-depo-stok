import type { ActionRequest } from "@/lib/hooks";
import type { YeniSayim } from "../types/count.types";

export const COUNT_ENDPOINT = "/inventory-counts";

export const countApi = {
  create: (data: YeniSayim): ActionRequest => ({ method: "post", url: COUNT_ENDPOINT, data, ok: "Sayım kaydedildi. Uygulanana kadar stok değişmez." }),
  apply: (id: string): ActionRequest => ({ method: "patch", url: `${COUNT_ENDPOINT}/${id}/apply`, ok: "Sayım uygulandı, stoklar düzeltildi." }),
  invalidate: [COUNT_ENDPOINT, "/warehouse-stocks", "/stock-movements", "/products", "/admin/stats"],
};
