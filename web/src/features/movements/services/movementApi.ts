import type { ActionRequest } from "@/lib/hooks";
import type { MovementKind, YeniHareket } from "../types/movement.types";

export const MOVEMENT_ENDPOINT = "/stock-movements";

export const movementApi = {
  listUrl: (tip?: string) => `${MOVEMENT_ENDPOINT}${tip ? `?tip=${tip}` : ""}`,
  recentUrl: (limit: number) => `${MOVEMENT_ENDPOINT}?limit=${limit}`,
  create: (tur: MovementKind, data: YeniHareket, ok: string): ActionRequest => ({ method: "post", url: `${MOVEMENT_ENDPOINT}/${tur}`, data, ok }),
  invalidate: [MOVEMENT_ENDPOINT, "/warehouse-stocks", "/products", "/admin/stats"],
};
