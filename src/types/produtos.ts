export type StatusObjeto = "AGUARDANDO_DONO" | "DEVOLVIDO";

export interface Categoria {
    id: number;
    nome: string;
}

export interface Solicitacao {
    id: number;
    nome: string;
    contato: string;
    descricao: string;
    dataSolicitacao: string;
}

export interface Produto {
    id: number;
    nome: string;
    quantidade: string;
    descricao?: string;
    categoria?: string;
    imagemUrl: string;
    encontradoEm: string;
    status?: "AGUARDANDO_DONO" | "DEVOLVIDO";
    dataEncontrado?: string;
    possiveisDonos?: Solicitacao[];
}

export interface ProdutoResponse {
    nome: string;
    descricao: string;
    quantidade: string;
    categoria: string;
    encontradoEm: string;
    status: StatusObjeto;
    dataEncontrado: string;
    imagemUrl: string;
}

export interface Stats {
    total: number
    devolvidos: number
    tempoMedioDias: number
}