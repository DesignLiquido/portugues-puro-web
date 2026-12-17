import { DocumentoInterface } from './interfaces';
import { instrucoes } from './exemplos';

const chaveArmazenamento = 'portugues-puro-web:documentos';

/** Quantas abas cabem na parte de baixo da tela, como no original. */
export const maximoDocumentos = 10;

/**
 * Os documentos abertos e qual deles está ativo.
 * Tudo fica guardado no `localStorage`, para sobreviver a recarregamentos da página.
 */
export class GerenciadorDocumentos {
    documentos: DocumentoInterface[] = [];
    idAtivo: string = '';

    constructor() {
        this.carregar();
        if (this.documentos.length === 0) {
            this.abrir(instrucoes.nome, instrucoes.codigo);
        }
    }

    /** O documento sendo editado. */
    get ativo(): DocumentoInterface {
        return this.documentos.find(documento => documento.id === this.idAtivo) ?? this.documentos[0];
    }

    /**
     * Abre um novo documento e o torna ativo.
     * Se já houver um documento com o mesmo nome, apenas o ativa.
     * @param nome O nome mostrado na aba.
     * @param texto O conteúdo inicial.
     * @returns O documento aberto, ou `undefined` se não houver mais abas livres.
     */
    abrir(nome: string, texto: string): DocumentoInterface | undefined {
        const existente = this.documentos.find(documento => documento.nome === nome);
        if (existente) {
            this.ativar(existente.id);
            return existente;
        }
        if (this.documentos.length >= maximoDocumentos) return undefined;

        const documento: DocumentoInterface = { id: crypto.randomUUID(), nome, texto };
        this.documentos.push(documento);
        this.ativar(documento.id);
        return documento;
    }

    /**
     * Torna ativo o documento com o identificador dado.
     * @param id O identificador do documento.
     */
    ativar(id: string): void {
        this.idAtivo = id;
        this.salvar();
    }

    /**
     * Atualiza o texto do documento ativo.
     * @param texto O novo texto.
     */
    atualizarTexto(texto: string): void {
        this.ativo.texto = texto;
        this.salvar();
    }

    /**
     * Muda o nome do documento ativo.
     * @param nome O novo nome.
     */
    renomear(nome: string): void {
        this.ativo.nome = nome;
        this.salvar();
    }

    /**
     * Fecha o documento ativo e ativa o vizinho.
     * Fechar o último documento reabre as instruções.
     */
    fecharAtivo(): void {
        const indice = this.documentos.indexOf(this.ativo);
        this.documentos.splice(indice, 1);
        if (this.documentos.length === 0) {
            this.abrir(instrucoes.nome, instrucoes.codigo);
            return;
        }
        this.ativar(this.documentos[Math.max(0, indice - 1)].id);
    }

    /**
     * Gera um nome ainda não usado, como "sem título 2".
     * @returns O nome livre.
     */
    nomeLivre(): string {
        let numero = 1;
        const nomes = new Set(this.documentos.map(documento => documento.nome));
        while (nomes.has(numero === 1 ? 'sem título' : `sem título ${numero}`)) numero++;
        return numero === 1 ? 'sem título' : `sem título ${numero}`;
    }

    private carregar(): void {
        try {
            const salvo = JSON.parse(localStorage.getItem(chaveArmazenamento) ?? 'null');
            if (salvo && Array.isArray(salvo.documentos)) {
                this.documentos = salvo.documentos;
                this.idAtivo = salvo.idAtivo;
            }
        } catch {
            this.documentos = [];
        }
    }

    private salvar(): void {
        localStorage.setItem(chaveArmazenamento, JSON.stringify({ documentos: this.documentos, idAtivo: this.idAtivo }));
    }
}
