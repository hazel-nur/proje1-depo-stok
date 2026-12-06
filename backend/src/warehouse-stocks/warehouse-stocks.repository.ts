import { Injectable } from '@nestjs/common';
import { PrismaService } from '../shared/prisma.service';

const ILISKILER = {
  warehouse: { select: { id: true, ad: true } },
  product: { select: { id: true, ad: true, sku: true, birim: true, minStokSeviyesi: true } },
};

@Injectable()
export class WarehouseStocksRepository {
  constructor(private prisma: PrismaService) {}

  findAll(filter: { warehouseId?: string; productId?: string }) {
    return this.prisma.warehouseStock.findMany({
      where: {
        ...(filter.warehouseId ? { warehouseId: filter.warehouseId } : {}),
        ...(filter.productId ? { productId: filter.productId } : {}),
        warehouse: { deletedAt: null },
        product: { deletedAt: null },
      },
      include: ILISKILER,
      orderBy: [{ warehouse: { ad: 'asc' } }, { product: { ad: 'asc' } }],
    });
  }

  // Toplam stoğu minimum seviyenin altına düşen aktif ürünler
  async findLowStockProducts() {
    // Prisma iki kolonu birbiriyle karşılaştıramaz; aktif ürünleri çekip serviste süzüyoruz.
    const urunler = await this.prisma.product.findMany({
      where: { deletedAt: null },
      select: { id: true, ad: true, sku: true, birim: true, stokMiktari: true, minStokSeviyesi: true },
    });
    return urunler
      .filter((u) => u.stokMiktari < u.minStokSeviyesi)
      .sort(
        (x, y) =>
          y.minStokSeviyesi - y.stokMiktari - (x.minStokSeviyesi - x.stokMiktari) || x.ad.localeCompare(y.ad, 'tr'),
      );
  }

  findStocksOfProducts(productIds: string[]) {
    return this.prisma.warehouseStock.findMany({
      where: { productId: { in: productIds }, miktar: { gt: 0 }, warehouse: { deletedAt: null } },
      include: { warehouse: { select: { id: true, ad: true } } },
    });
  }
}
