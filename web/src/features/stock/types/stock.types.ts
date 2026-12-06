export interface WarehouseStock {
  id: string;
  miktar: number;
  warehouse: { id: string; ad: string };
  product: { id: string; ad: string; sku: string; birim: string; minStokSeviyesi: number };
}

export interface LowStockProduct {
  id: string;
  ad: string;
  sku: string;
  birim: string;
  stokMiktari: number;
  minStokSeviyesi: number;
  eksikMiktar: number;
  depolar: { depoAdi: string; miktar: number }[];
}
