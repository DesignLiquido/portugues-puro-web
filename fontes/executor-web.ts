import { ErroExecucaoInterface, MensagemTrabalhadorInterface } from './interfaces';

/**
 * Executa programas no trabalhador (Web Worker) e permite interrompê-los.
 *
 * Um trabalhador novo é criado para cada execução: assim, interromper um programa
 * travado é só encerrar o trabalhador, sem estado que sobre para a próxima vez.
 */
export class ExecutorWeb {
    private trabalhador: Worker | undefined;

    /** Se há um programa em execução. */
    get executando(): boolean {
        return this.trabalhador !== undefined;
    }

    /**
     * Executa um programa.
     * @param codigo O código-fonte.
     * @param aoEscrever Chamada para cada texto que o programa escreve.
     * @param aoErrar Chamada para cada erro de leitura ou de execução.
     * @param aoTerminar Chamada quando o programa termina, com a duração em milissegundos.
     */
    executar(
        codigo: string,
        aoEscrever: (texto: string) => void,
        aoErrar: (erro: ErroExecucaoInterface) => void,
        aoTerminar: (duracaoMs: number) => void,
    ): void {
        this.interromper();
        const trabalhador = new Worker('trabalhador.js');
        this.trabalhador = trabalhador;

        trabalhador.onmessage = (evento: MessageEvent<MensagemTrabalhadorInterface>) => {
            const mensagem = evento.data;
            switch (mensagem.tipo) {
                case 'saida':
                    aoEscrever(mensagem.texto ?? '');
                    break;
                case 'erro':
                    if (mensagem.erro) aoErrar(mensagem.erro);
                    break;
                case 'fim':
                    this.interromper();
                    aoTerminar(mensagem.duracaoMs ?? 0);
                    break;
            }
        };
        trabalhador.onerror = (evento) => {
            aoErrar({ etapa: 'execução', mensagem: evento.message || 'Erro desconhecido no trabalhador.' });
            this.interromper();
            aoTerminar(0);
        };

        trabalhador.postMessage({ codigo });
    }

    /** Encerra o programa em execução, se houver. */
    interromper(): void {
        this.trabalhador?.terminate();
        this.trabalhador = undefined;
    }
}
