/** A mensagem que a página envia ao trabalhador (Web Worker) para executar um programa. */
export interface PedidoExecucaoInterface {
    /** O código-fonte a executar. */
    codigo: string;
}
