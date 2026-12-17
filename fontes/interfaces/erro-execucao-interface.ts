/** Um erro encontrado ao ler ou executar um programa. */
export interface ErroExecucaoInterface {
    /** A etapa em que o erro aconteceu. */
    etapa: 'lexador' | 'avaliador' | 'execução';
    /** A mensagem do erro, em português. */
    mensagem: string;
    /** A linha do código-fonte, contada a partir de 1, quando conhecida. */
    linha?: number;
}
