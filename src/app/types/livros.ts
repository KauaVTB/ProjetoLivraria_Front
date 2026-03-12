export type Livro = {
  id: number;
  titulo: string;
  autor: string;
  anoPublicacao: number;
  clientes?: Array<string | { id?: number; nome?: string }>;
  cliente?: string[];
};
