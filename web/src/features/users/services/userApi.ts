import type { ActionRequest } from "@/lib/hooks";
import type { YeniKullanici } from "../types/user.types";

export const USER_ENDPOINT = "/users";

export const userApi = {
  create: (data: YeniKullanici): ActionRequest => ({ method: "post", url: USER_ENDPOINT, data, ok: "Kullanıcı oluşturuldu." }),
  setRole: (id: string, ad: string, role: string): ActionRequest => ({ method: "patch", url: `${USER_ENDPOINT}/${id}/role`, data: { role }, ok: `${ad} artık "${role}".` }),
  remove: (id: string): ActionRequest => ({ method: "delete", url: `${USER_ENDPOINT}/${id}`, ok: "Kullanıcı silindi." }),
  invalidate: [USER_ENDPOINT, "/admin/stats"],
};
