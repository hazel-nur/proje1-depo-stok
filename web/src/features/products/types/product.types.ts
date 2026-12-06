export interface Product {
  id: string;
  ad: string;
  sku: string;
  aciklama?: string | null;
  birim: string;
  fiyat: number;
  stokMiktari: number;
  minStokSeviyesi: number;
  categoryId: string;
  category?: { id: string; ad: string };
  deletedAt?: string | null;
}
