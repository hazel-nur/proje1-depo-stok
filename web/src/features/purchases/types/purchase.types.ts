export interface PurchaseItem {
  id: string;
  productId: string;
  miktar: number;
  birimFiyat: number;
  product?: { id: string; ad: string };
}

export interface PurchaseRequest {
  id: string;
  supplierId: string;
  warehouseId: string;
  durum: "BEKLIYOR" | "ONAYLANDI" | "REDDEDILDI" | "TESLIM_ALINDI" | "IPTAL";
  aciklama?: string | null;
  redNedeni?: string | null;
  createdAt: string;
  supplier: { id: string; ad: string };
  warehouse: { id: string; ad: string };
  requestedBy?: { id: string; ad: string };
  toplamTutar: number;
  items: PurchaseItem[];
}

export interface YeniSatinAlma {
  supplierId: string;
  warehouseId: string;
  aciklama?: string;
  items: { productId: string; miktar: number; birimFiyat: number }[];
}
