export interface TransferRequest {
  id: string;
  productId: string;
  miktar: number;
  sourceWarehouseId: string;
  targetWarehouseId: string;
  durum: "BEKLIYOR" | "ONAYLANDI" | "REDDEDILDI" | "IPTAL";
  aciklama?: string | null;
  redNedeni?: string | null;
  createdAt: string;
  product: { id: string; ad: string };
  sourceWarehouse: { id: string; ad: string };
  targetWarehouse: { id: string; ad: string };
  requestedBy?: { id: string; ad: string };
}

export interface YeniTransfer {
  productId: string;
  sourceWarehouseId: string;
  targetWarehouseId: string;
  miktar: number;
  aciklama?: string;
}
