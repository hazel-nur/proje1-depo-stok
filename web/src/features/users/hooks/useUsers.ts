"use client";
import { useList } from "@/lib/hooks";
import { USER_ENDPOINT } from "../services/userApi";
import type { User } from "../types/user.types";

export function useUsers(enabled = true) {
  return useList<User[]>(USER_ENDPOINT, enabled);
}
