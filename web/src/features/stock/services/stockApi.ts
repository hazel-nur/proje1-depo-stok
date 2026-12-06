export const STOCK_ENDPOINT = "/warehouse-stocks";

export const stockApi = {
  listUrl: (warehouseId?: string) => `${STOCK_ENDPOINT}${warehouseId ? `?warehouseId=${warehouseId}` : ""}`,
  lowUrl: `${STOCK_ENDPOINT}/low`,
};
