"use client";
import { LoginForm } from "@/features/auth/components/login-form";
import { useAuthStore } from "@/store/auth.store";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function HomePage() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const isHydrated = useAuthStore((s) => s.isHydrated);

  useEffect(() => {
    if (isHydrated && user) {
      router.replace("/dashboard");
    }
  }, [user, isHydrated, router]);


  return (
    <main
      className="
                flex
                min-h-screen
                items-center
                justify-center
                bg-gradient-to-b
                from-background
                to-secondary/50
                px-4
            "
    >
      <LoginForm />
    </main>
  );
}