export type Usuario = {
  id?: number;
  nome: string;
  cargo: 'ADMIN' | 'USER' | string;
};
