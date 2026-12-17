import { ErroExecucaoInterface } from './erro-execucao-interface';

/** Uma mensagem que o trabalhador (Web Worker) envia de volta à página durante uma execução. */
export interface MensagemTrabalhadorInterface {
    /** "saida" para cada texto escrito, "erro" para cada erro e "fim" quando a execução termina. */
    tipo: 'saida' | 'erro' | 'fim';
    /** O texto escrito pelo programa, quando `tipo` é "saida". */
    texto?: string;
    /** O erro, quando `tipo` é "erro". */
    erro?: ErroExecucaoInterface;
    /** A duração da execução, quando `tipo` é "fim". */
    duracaoMs?: number;
}
