import { Lexador } from '@designliquido/portugues-puro/lexador';
import { AvaliadorSintatico } from '@designliquido/portugues-puro/avaliador-sintatico';
import { Interpretador } from '@designliquido/portugues-puro/interpretador';

import { ErroExecucaoInterface, ResultadoExecucaoInterface } from './interfaces';

/**
 * Lê e executa um programa em Português Puro.
 *
 * Erros de leitura (lexador e avaliador sintático) impedem a execução: todos são
 * devolvidos de uma vez, para que a pessoa possa corrigi-los juntos.
 *
 * Não depende do navegador: roda tanto no trabalhador (Web Worker) quanto nos testes unitários.
 * @param codigo O código-fonte do programa.
 * @param aoEscrever Chamada para cada texto que o programa escreve.
 * @returns Os erros encontrados e a duração da execução.
 */
export async function executarCodigo(codigo: string, aoEscrever: (texto: string) => void): Promise<ResultadoExecucaoInterface> {
    const inicio = performance.now();
    const erros: ErroExecucaoInterface[] = [];
    const terminar = (): ResultadoExecucaoInterface => ({ erros, duracaoMs: Math.round(performance.now() - inicio) });

    const resultadoLexador = new Lexador().mapear(codigo.split(/\r?\n/));
    for (const erro of resultadoLexador.erros) {
        erros.push({ etapa: 'lexador', mensagem: erro.mensagem, linha: erro.linha });
    }

    const avaliador = new AvaliadorSintatico();
    const declaracoes = avaliador.analisarComRecuperacao(resultadoLexador.simbolos);
    for (const erro of avaliador.erros) {
        erros.push({ etapa: 'avaliador', mensagem: erro.message, linha: erro.simbolo?.linha });
    }

    if (erros.length > 0) return terminar();

    const interpretador = new Interpretador((texto: string) => aoEscrever(String(texto)));
    try {
        await interpretador.interpretar(declaracoes);
    } catch (erro: any) {
        erros.push({ etapa: 'execução', mensagem: erro?.message ?? String(erro), linha: erro?.linha ?? erro?.simbolo?.linha });
    }

    for (const erro of interpretador.erros) {
        erros.push({
            etapa: 'execução',
            mensagem: erro.erroInterno?.message ?? erro.mensagem ?? String(erro),
            linha: erro.linha ?? erro.simbolo?.linha,
        });
    }

    return terminar();
}
