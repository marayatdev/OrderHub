import { api } from "@/lib/axios";

export type LoginDTO = {
  email: string;
  password: string;
};

export type LoginResponse = {
  accessToken: string;
  user: {
    id: string;
    email: string;
    role: "admin" | "cashier";
  };
};

export const authService = {
  login: async (data: LoginDTO) => {
    const res = await api.post<LoginResponse>("/auth/login", data);
    return res.data;
  },

  me: async () => {
    const res = await api.get("/auth/me");
    console.log("Me response:", res.data.data);
    return res.data.data;
  },
};
