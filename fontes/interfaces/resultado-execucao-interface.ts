import { ErroExecucaoInterface } from './erro-execucao-interface';

/** O resultado de uma execução completa de um programa. */
export interface ResultadoExecucaoInterface {
    /** Os erros encontrados. Vazio quando o programa executou sem problemas. */
    erros: ErroExecucaoInterface[];
    /** Quanto tempo a leitura e a execução levaram, em milissegundos. */
    duracaoMs: number;
}
