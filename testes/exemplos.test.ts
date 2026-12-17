import { executarCodigo } from '../fontes/execucao';
import { exemplos, instrucoes } from '../fontes/exemplos';

describe('Exemplos', () => {
    it.each([instrucoes, ...exemplos].map(exemplo => [exemplo.nome, exemplo.codigo]))(
        '"%s" executa sem erros e escreve algo',
        async (_nome, codigo) => {
            const saidas: string[] = [];
            const resultado = await executarCodigo(codigo, texto => saidas.push(texto));
            expect(resultado.erros).toEqual([]);
            expect(saidas.length).toBeGreaterThan(0);
        },
    );

    it('Fatorial escreve o resultado certo', async () => {
        const saidas: string[] = [];
        await executarCodigo(exemplos.find(exemplo => exemplo.nome === 'Fatorial')!.codigo, texto => saidas.push(texto));
        expect(saidas).toEqual(['O fatorial de 5 é igual a 120.']);
    });

    it('Tipos escreve a contagem convertida para texto', async () => {
        const saidas: string[] = [];
        await executarCodigo(exemplos.find(exemplo => exemplo.nome === 'Tipos')!.codigo, texto => saidas.push(texto));
        expect(saidas).toEqual(['A contagem é 7.']);
    });
});

describe('Regras do original', () => {
    it('Chamar "execute o programa" no fim do código é um erro: a linha faria parte da própria rotina', async () => {
        const resultado = await executarCodigo('Rotina para que se execute o programa:\n  Escreva "oi".\n\nExecute o programa.', () => {});
        expect(resultado.erros[0].mensagem).toContain('é executada automaticamente e não deve ser chamada');
        expect(resultado.erros[0].linha).toBe(4);
    });

    it('"junto com" não converte números', async () => {
        const resultado = await executarCodigo('Rotina para que se execute o programa:\n  Escreva "x" junto com 1.', () => {});
        expect(resultado.erros[0].mensagem).toContain('"junto com" só junta textos');
    });
});

describe('Erros', () => {
    it('Devolve erros de leitura com a linha, sem executar', async () => {
        const saidas: string[] = [];
        const resultado = await executarCodigo('Escreva "a".\nFaça algo que não existe.', texto => saidas.push(texto));
        expect(resultado.erros.length).toBeGreaterThan(0);
        expect(resultado.erros[0].linha).toBe(2);
        expect(saidas).toEqual([]);
    });
});
