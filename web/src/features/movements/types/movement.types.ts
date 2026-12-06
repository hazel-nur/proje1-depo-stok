export type MovementKind = "entry" | "exit" | "transfer";

export interface StockMovement {
  id: string;
  tip: "GIRIS" | "CIKIS" | "TRANSFER";
  productId: string;
  miktar: number;
  aciklama?: string | null;
  createdAt: string;
  product: { id: string; ad: string };
  sourceWarehouse?: { id: string; ad: string } | null;
  targetWarehouse?: { id: string; ad: string } | null;
  user?: { id: string; ad: string };
}

export interface YeniHareket {
  productId: string;
  warehouseId?: string;
  sourceWarehouseId?: string;
  targetWarehouseId?: string;
  miktar: number;
  aciklama?: string;
}
