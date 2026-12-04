import type { Produto } from "../types/produtos";

const APi_URL = "https://fynd-back-end.onrender.com";

export async function buscaProdutos() {
    try {
        const resposta = await fetch(`${APi_URL}/api/produtos`);
        if (!resposta.ok) throw new Error("Erro ao buscar Objeto.");
        return await resposta.json();   
    } catch (erro) {
        console.log("Erro na API (produtos):", erro);
        throw erro;
    }
}

export async function buscaStats() {
    try {
        const resposta = await fetch(`${APi_URL}/api/stats`);
        if (!resposta.ok) throw new Error("Erro ao buscar estatísticas.");
        return await resposta.json();
    } catch (erro) {
        console.log("Erro na API (stats):", erro);
        throw erro;
    }
}

export async function buscaCategorias() {
    try {
        const resposta = await fetch(`${APi_URL}/api/categorias`);
        if (!resposta.ok) throw new Error("Erro ao buscar categorias.");
        return await resposta.json();
    } catch (erro) {
        console.log("Erro na API (categorias):", erro);
        throw erro;
    }
}

export async function criaCategoria(nome: string) {
    try {
        const resposta = await fetch(`${APi_URL}/api/categorias`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ nome }),
        });
        if (!resposta.ok) throw new Error("Erro ao criar categoria.");
        const texto = await resposta.text();
        return texto ? JSON.parse(texto) : null;
    } catch (erro) {
        console.log("Erro na API (criar categoria):", erro);
        throw erro;
    }
}

export async function criaProduto(dados: Partial<Produto>) {
    try {
        const resposta = await fetch(`${APi_URL}/api/produtos`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(dados),
        });
        if (!resposta.ok) throw new Error("Erro ao cadastrar objeto.");
        const texto = await resposta.text();
        return texto ? JSON.parse(texto) : null;
    } catch (erro) {
        console.log("Erro na API (criar):", erro);
        throw erro;
    }
}

export async function atualizaProduto(id: number, dados: Partial<Produto>) {
    try {
        const resposta = await fetch(`${APi_URL}/api/produtos/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(dados),
        });
        if (!resposta.ok) throw new Error("Erro ao atualizar objeto.");
        const texto = await resposta.text();
        return texto ? JSON.parse(texto) : null;
    } catch (erro) {
        console.log("Erro na API (atualizar):", erro);
        throw erro;
    }
}

export async function deletaProduto(id: number) {
    try {
        const resposta = await fetch(`${APi_URL}/api/produtos/${id}`, {
            method: "DELETE",
        });
        if (!resposta.ok) throw new Error("Erro ao deletar objeto.");
    } catch (erro) {
        console.log("Erro na API (deletar):", erro);
        throw erro;
    }
}

export async function criaSolicitacao(
    produtoId: number,
    dados: { nome: string; contato: string; descricao: string }
) {
    try {
        const resposta = await fetch(`${APi_URL}/api/produtos/${produtoId}/solicitacoes`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(dados),
        });
        if (!resposta.ok) throw new Error("Erro ao enviar solicitação.");
        const texto = await resposta.text();
        return texto ? JSON.parse(texto) : null;
    } catch (erro) {
        console.log("Erro na API (solicitação):", erro);
        throw erro;
    }
}

export async function buscaSolicitacoes(produtoId: number) {
    try {
        const resposta = await fetch(`${APi_URL}/api/produtos/${produtoId}/solicitacoes`);
        if (!resposta.ok) throw new Error("Erro ao buscar possíveis donos.");
        return await resposta.json();
    } catch (erro) {
        console.log("Erro na API (possíveis donos):", erro);
        throw erro;
    }
}

export { APi_URL };

