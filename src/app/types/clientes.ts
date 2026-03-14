export type Cliente = {
    id: number;
    nome: string;
    email: string;
    livros?: Array<string | {id?: number, titulo?: string, anoPublicacao?: number}>;
    livro_id?: string[];

}
