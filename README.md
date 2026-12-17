# Português Puro Web

Demonstração do [Português Puro](https://github.com/DesignLiquido/portugues-puro) funcional em qualquer navegador de internet.

A tela é inspirada no CAL-4700 e no [PAL-1000](https://github.com/elenderg/PAL-1000): uma fileira de menus de A a Z no alto, uma barra de estado ao lado, o editor ocupando a tela e as abas dos documentos abertos embaixo.

## Como usar

- **Menus de A a Z**: cada letra reúne os comandos que começam por ela. `E` executa o programa e abre os exemplos; `N` cria um documento; `S` salva no computador; `A` abre um arquivo.
- **`*`**: paleta de cores.
- **Barra de estado**: mostra a linha e a coluna do cursor, quantas linhas estão selecionadas e avisos como "texto copiado".
- **Abas**: até 10 documentos abertos, guardados no navegador entre visitas.

| Atalho | Comando |
| --- | --- |
| `Ctrl+Enter` ou `F5` | Execute o programa |
| `Esc` | Interrompa o programa |
| `Ctrl+S` | Salve no computador (`.pop`) |
| `Ctrl+O` | Abra um arquivo |
| `Alt+N` | Novo documento |
| `Alt+W` | Feche o documento |

Arquivos do Português Puro original, em Windows-1252, são reconhecidos ao abrir.

## Desenvolvimento

É necessário o [Node.js®](https://nodejs.org/pt-br) e o [Yarn](https://yarnpkg.com).

```
yarn
yarn testar
```

`yarn testar` empacota o projeto em `dist` e abre no navegador.

| Script | O que faz |
| --- | --- |
| `yarn empacotar` | Verifica os tipos, gera `dist/index.js` e `dist/trabalhador.js` com o esbuild e copia o HTML e o CSS |
| `yarn gerar-web:tempo-real` | Gera os pacotes a cada alteração |
| `yarn servir` | Serve `dist` em um servidor local |
| `yarn testes-unitarios` | Executa os testes unitários |
| `yarn publicar` | Empacota e publica no GitHub Pages |

### Estrutura

- `fontes/index.ts`: a tela (menus, editor, saída, abas, barra de estado).
- `fontes/execucao.ts`: lê e executa um programa com o lexador, o avaliador sintático e o interpretador do pacote `@designliquido/portugues-puro`.
- `fontes/trabalhador.ts`: o Web Worker que executa os programas, para que a tela não trave e o programa possa ser interrompido.
- `fontes/exemplos.ts`: os exemplos do menu `E` e o documento de instruções.
- `fontes/interfaces`: as interfaces, uma por arquivo.

Para testar com uma versão local do Português Puro, troque a dependência por `"@designliquido/portugues-puro": "file:../portugues-puro/dist"` depois de `yarn empacotar` no outro projeto.

## Limitações atuais

- Não há entrada de dados (`Leia ... desde a StdIn`): o interpretador ainda não recebe uma função de leitura.
- Programas gráficos (como `Olá Terra` e `Pong`) não desenham: o interpretador ainda não tem uma tela.
- A biblioteca padrão não é carregada: ela demora segundos para ser lida e ainda não executa por completo. Os exemplos usam só o que o interpretador faz sozinho.
