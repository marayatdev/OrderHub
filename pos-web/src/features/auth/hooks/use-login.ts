"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

import { authService } from "../services/auth.service";
import { useAuthStore } from "@/store/auth.store";

export function useLogin() {
  const router = useRouter();
  const setUser = useAuthStore((s) => s.setUser);
  const setAuth = useAuthStore((s) => s.setAuth);

  return useMutation({
    mutationFn: authService.login,

    onSuccess: async (loginData) => {
      // 1. เก็บ token ก่อน (ถ้ามี)
      if (loginData.accessToken) {
        setAuth(null as any, loginData.accessToken);
      }

      // 2. ยิง /auth/me เพื่อเอา user จริง
      const me = await authService.me();

      // 3. set user จริงเข้า store
      setUser(me);

      // 4. ไป dashboard
      router.push("/dashboard");
    },

    onError: () => {
      alert("Login failed");
    },
  });
}
