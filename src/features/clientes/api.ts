import { http } from "../../services/http";

export type Cliente = {
  id: number;
  nome: string;
  documento?: string;
  email?: string;
  telefone?: string;
};

type Paginated<T> = {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
};

export async function listarClientes(search?: string) {
  const { data } = await http.get<Cliente[] | Paginated<Cliente>>("/clientes/", {
    params: search ? { search } : undefined,
  });
  return Array.isArray(data) ? data : data.results;
}
