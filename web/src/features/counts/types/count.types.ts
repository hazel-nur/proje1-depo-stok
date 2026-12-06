export interface InventoryCountItem {
  id: string;
  productId: string;
  beklenenMiktar: number;
  sayilanMiktar: number;
  fark: number;
  product?: { id: string; ad: string };
}

export interface InventoryCount {
  id: string;
  warehouseId: string;
  durum: "ACIK" | "UYGULANDI";
  aciklama?: string | null;
  createdAt: string;
  warehouse: { id: string; ad: string };
  createdBy?: { id: string; ad: string };
  items: InventoryCountItem[];
}

export interface YeniSayim {
  warehouseId: string;
  aciklama?: string;
  items: { productId: string; sayilanMiktar: number }[];
}
