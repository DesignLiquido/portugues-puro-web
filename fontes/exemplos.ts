import { ExemploInterface } from './interfaces';

/**
 * O documento aberto na primeira visita, como a aba "instructions" do original.
 * É também um programa válido: as linhas iniciadas por "\" são comentários.
 */
export const instrucoes: ExemploInterface = {
    nome: 'instruções',
    codigo: `\\ Bem-vindo ao Português Puro!
\\
\\ Programas em Português Puro são escritos em frases comuns, terminadas por ponto final.
\\ Linhas que começam com uma barra invertida, como esta, são comentários.
\\
\\ Os botões de A a Z, no alto da tela, são menus: cada letra reúne os comandos
\\ que começam por ela. Por exemplo:
\\
\\   E   Execute o programa (Ctrl+Enter), ou abra um dos exemplos.
\\   N   Novo documento.
\\   S   Salve o documento no seu computador (Ctrl+S).
\\   A   Abra um arquivo do seu computador.
\\   *   Escolha a paleta de cores.
\\
\\ Cada documento aberto aparece como uma aba na parte de baixo da tela.
\\ Experimente executar este documento agora.
\\
\\ A rotina "execute o programa" é o ponto de partida: ela é executada
\\ automaticamente, sem que seja preciso chamá-la.

Rotina para que se execute o programa:
  Escreva "Olá! Eu sou o Português Puro.".
  Escreva "Abra o menu E para ver mais exemplos.".
`,
};

/** Os exemplos oferecidos no menu "E". Só usam o que o interpretador faz sem a biblioteca padrão. */
export const exemplos: ExemploInterface[] = [
    {
        nome: 'Olá Mundo',
        codigo: `Rotina para que se execute o programa:
  Escreva "Olá, mundo!".
`,
    },
    {
        nome: 'Contexto',
        codigo: `\\ O artigo definido "o" faz referência ao nome declarado na frase anterior.
Atribua "João" para uma string denominada nome.
Escreva o nome.
`,
    },
    {
        nome: 'Tipos',
        codigo: `\\ Uma declaração de tipo ensina algo novo ao motor da linguagem.
Uma contagem é um número.

Rotina para que se execute o programa:
  Atribua 3 para uma contagem.
  Adicione 4 à contagem.
  \\ "Junto com" só junta textos: a contagem é convertida para uma string antes.
  Converta a contagem para uma string denominada total.
  Escreva "A contagem é " junto com o total junto com ".".
`,
    },
    {
        nome: 'Fatorial',
        codigo: `O fatorial é um número.

Rotina para que se calcule o fatorial de um número:
  Atribua 1 para o fatorial.
  Se o número for menor do que 2, retorne.
  Atribua 2 para um número denominado contador.
  Itere.
    Multiplique o fatorial pelo contador.
    Adicione 1 ao contador.
    Se o contador for maior do que o número, pare.
  Reitere.

Rotina para que se execute o programa:
  Atribua 5 para um número denominado número.
  \\ "Desse número" é "de o número". "Do", "da", "dos" e "das" fazem parte de nomes,
  \\ como em "botão do mouse", e não introduzem argumentos.
  Calcule o fatorial desse número.
  Converta o número para uma string denominada valor.
  Converta o fatorial para uma string denominada resultado.
  Escreva "O fatorial de " junto com o valor junto com " é igual a " junto com o resultado junto com ".".
`,
    },
    {
        nome: 'Textos',
        codigo: `Rotina para que se execute o programa:
  Atribua "português puro" para uma string denominada frase.
  Capitalize a frase.
  Escreva a frase.
  Escreva "linha um" junto com a quebra de linha junto com "linha dois".
`,
    },
];
