export type Autor = {
    id: number;
    nome: string;
    livros?: Array<string | { id?: number; titulo?: string; anoPublicacao?: number }>;

}
