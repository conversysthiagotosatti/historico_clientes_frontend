import { http } from "../../services/http";

export type LoginRequest = {
  username: string;
  password: string;
};

export type LoginResponse = {
  access: string;
  refresh?: string;
  user?: {
    username?: string;
    nome?: string;
  };
};

export async function login(payload: LoginRequest) {
  // Exemplo padrão (SimpleJWT costuma usar /api/token/)
  const { data } = await http.post<LoginResponse>("/auth/login/", payload);
  return data;
}

