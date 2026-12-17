/**
 * O trabalhador (Web Worker) que executa os programas.
 *
 * Executar fora da página mantém a tela respondendo durante programas longos
 * e permite interromper um programa travado com `Worker.terminate()`.
 */
import { executarCodigo } from './execucao';
import { MensagemTrabalhadorInterface, PedidoExecucaoInterface } from './interfaces';

const contexto = self as unknown as {
    onmessage: ((evento: MessageEvent<PedidoExecucaoInterface>) => void) | null;
    postMessage: (mensagem: MensagemTrabalhadorInterface) => void;
};

contexto.onmessage = async (evento) => {
    const resultado = await executarCodigo(evento.data.codigo, texto => contexto.postMessage({ tipo: 'saida', texto }));
    for (const erro of resultado.erros) {
        contexto.postMessage({ tipo: 'erro', erro });
    }
    contexto.postMessage({ tipo: 'fim', duracaoMs: resultado.duracaoMs });
};
