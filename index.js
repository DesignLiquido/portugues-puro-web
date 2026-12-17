"use strict";
(() => {
  // fontes/exemplos.ts
  var instrucoes = {
    nome: "instru\xE7\xF5es",
    codigo: `\\ Bem-vindo ao Portugu\xEAs Puro!
\\
\\ Programas em Portugu\xEAs Puro s\xE3o escritos em frases comuns, terminadas por ponto final.
\\ Linhas que come\xE7am com uma barra invertida, como esta, s\xE3o coment\xE1rios.
\\
\\ Os bot\xF5es de A a Z, no alto da tela, s\xE3o menus: cada letra re\xFAne os comandos
\\ que come\xE7am por ela. Por exemplo:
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
\\ A rotina "execute o programa" \xE9 o ponto de partida: ela \xE9 executada
\\ automaticamente, sem que seja preciso cham\xE1-la.

Rotina para que se execute o programa:
  Escreva "Ol\xE1! Eu sou o Portugu\xEAs Puro.".
  Escreva "Abra o menu E para ver mais exemplos.".
`
  };
  var exemplos = [
    {
      nome: "Ol\xE1 Mundo",
      codigo: `Rotina para que se execute o programa:
  Escreva "Ol\xE1, mundo!".
`
    },
    {
      nome: "Contexto",
      codigo: `\\ O artigo definido "o" faz refer\xEAncia ao nome declarado na frase anterior.
Atribua "Jo\xE3o" para uma string denominada nome.
Escreva o nome.
`
    },
    {
      nome: "Tipos",
      codigo: `\\ Uma declara\xE7\xE3o de tipo ensina algo novo ao motor da linguagem.
Uma contagem \xE9 um n\xFAmero.

Rotina para que se execute o programa:
  Atribua 3 para uma contagem.
  Adicione 4 \xE0 contagem.
  \\ "Junto com" s\xF3 junta textos: a contagem \xE9 convertida para uma string antes.
  Converta a contagem para uma string denominada total.
  Escreva "A contagem \xE9 " junto com o total junto com ".".
`
    },
    {
      nome: "Fatorial",
      codigo: `O fatorial \xE9 um n\xFAmero.

Rotina para que se calcule o fatorial de um n\xFAmero:
  Atribua 1 para o fatorial.
  Se o n\xFAmero for menor do que 2, retorne.
  Atribua 2 para um n\xFAmero denominado contador.
  Itere.
    Multiplique o fatorial pelo contador.
    Adicione 1 ao contador.
    Se o contador for maior do que o n\xFAmero, pare.
  Reitere.

Rotina para que se execute o programa:
  Atribua 5 para um n\xFAmero denominado n\xFAmero.
  \\ "Desse n\xFAmero" \xE9 "de o n\xFAmero". "Do", "da", "dos" e "das" fazem parte de nomes,
  \\ como em "bot\xE3o do mouse", e n\xE3o introduzem argumentos.
  Calcule o fatorial desse n\xFAmero.
  Converta o n\xFAmero para uma string denominada valor.
  Converta o fatorial para uma string denominada resultado.
  Escreva "O fatorial de " junto com o valor junto com " \xE9 igual a " junto com o resultado junto com ".".
`
    },
    {
      nome: "Textos",
      codigo: `Rotina para que se execute o programa:
  Atribua "portugu\xEAs puro" para uma string denominada frase.
  Capitalize a frase.
  Escreva a frase.
  Escreva "linha um" junto com a quebra de linha junto com "linha dois".
`
    }
  ];

  // fontes/documentos.ts
  var chaveArmazenamento = "portugues-puro-web:documentos";
  var maximoDocumentos = 10;
  var GerenciadorDocumentos = class {
    constructor() {
      this.documentos = [];
      this.idAtivo = "";
      this.carregar();
      if (this.documentos.length === 0) {
        this.abrir(instrucoes.nome, instrucoes.codigo);
      }
    }
    /** O documento sendo editado. */
    get ativo() {
      return this.documentos.find((documento) => documento.id === this.idAtivo) ?? this.documentos[0];
    }
    /**
     * Abre um novo documento e o torna ativo.
     * Se já houver um documento com o mesmo nome, apenas o ativa.
     * @param nome O nome mostrado na aba.
     * @param texto O conteúdo inicial.
     * @returns O documento aberto, ou `undefined` se não houver mais abas livres.
     */
    abrir(nome, texto) {
      const existente = this.documentos.find((documento2) => documento2.nome === nome);
      if (existente) {
        this.ativar(existente.id);
        return existente;
      }
      if (this.documentos.length >= maximoDocumentos) return void 0;
      const documento = { id: crypto.randomUUID(), nome, texto };
      this.documentos.push(documento);
      this.ativar(documento.id);
      return documento;
    }
    /**
     * Torna ativo o documento com o identificador dado.
     * @param id O identificador do documento.
     */
    ativar(id) {
      this.idAtivo = id;
      this.salvar();
    }
    /**
     * Atualiza o texto do documento ativo.
     * @param texto O novo texto.
     */
    atualizarTexto(texto) {
      this.ativo.texto = texto;
      this.salvar();
    }
    /**
     * Muda o nome do documento ativo.
     * @param nome O novo nome.
     */
    renomear(nome) {
      this.ativo.nome = nome;
      this.salvar();
    }
    /**
     * Fecha o documento ativo e ativa o vizinho.
     * Fechar o último documento reabre as instruções.
     */
    fecharAtivo() {
      const indice = this.documentos.indexOf(this.ativo);
      this.documentos.splice(indice, 1);
      if (this.documentos.length === 0) {
        this.abrir(instrucoes.nome, instrucoes.codigo);
        return;
      }
      this.ativar(this.documentos[Math.max(0, indice - 1)].id);
    }
    /**
     * Gera um nome ainda não usado, como "sem título 2".
     * @returns O nome livre.
     */
    nomeLivre() {
      let numero = 1;
      const nomes = new Set(this.documentos.map((documento) => documento.nome));
      while (nomes.has(numero === 1 ? "sem t\xEDtulo" : `sem t\xEDtulo ${numero}`)) numero++;
      return numero === 1 ? "sem t\xEDtulo" : `sem t\xEDtulo ${numero}`;
    }
    carregar() {
      try {
        const salvo = JSON.parse(localStorage.getItem(chaveArmazenamento) ?? "null");
        if (salvo && Array.isArray(salvo.documentos)) {
          this.documentos = salvo.documentos;
          this.idAtivo = salvo.idAtivo;
        }
      } catch {
        this.documentos = [];
      }
    }
    salvar() {
      localStorage.setItem(chaveArmazenamento, JSON.stringify({ documentos: this.documentos, idAtivo: this.idAtivo }));
    }
  };

  // fontes/executor-web.ts
  var ExecutorWeb = class {
    /** Se há um programa em execução. */
    get executando() {
      return this.trabalhador !== void 0;
    }
    /**
     * Executa um programa.
     * @param codigo O código-fonte.
     * @param aoEscrever Chamada para cada texto que o programa escreve.
     * @param aoErrar Chamada para cada erro de leitura ou de execução.
     * @param aoTerminar Chamada quando o programa termina, com a duração em milissegundos.
     */
    executar(codigo, aoEscrever, aoErrar, aoTerminar) {
      this.interromper();
      const trabalhador = new Worker("trabalhador.js");
      this.trabalhador = trabalhador;
      trabalhador.onmessage = (evento) => {
        const mensagem = evento.data;
        switch (mensagem.tipo) {
          case "saida":
            aoEscrever(mensagem.texto ?? "");
            break;
          case "erro":
            if (mensagem.erro) aoErrar(mensagem.erro);
            break;
          case "fim":
            this.interromper();
            aoTerminar(mensagem.duracaoMs ?? 0);
            break;
        }
      };
      trabalhador.onerror = (evento) => {
        aoErrar({ etapa: "execu\xE7\xE3o", mensagem: evento.message || "Erro desconhecido no trabalhador." });
        this.interromper();
        aoTerminar(0);
      };
      trabalhador.postMessage({ codigo });
    }
    /** Encerra o programa em execução, se houver. */
    interromper() {
      this.trabalhador?.terminate();
      this.trabalhador = void 0;
    }
  };

  // fontes/temas.ts
  var temas = [
    { nome: "Cinza cl\xE1ssico", fundo: "#dedede", superficie: "#ffffff", texto: "#1a1a1a", borda: "#1a1a1a", destaque: "#bcd4f0" },
    { nome: "Papel", fundo: "#f4ecd8", superficie: "#fffaf0", texto: "#3b2f22", borda: "#3b2f22", destaque: "#e8d39a" },
    { nome: "Lousa", fundo: "#26332b", superficie: "#33443a", texto: "#e8efe9", borda: "#e8efe9", destaque: "#4f6b5a" },
    { nome: "Noite", fundo: "#1e1e24", superficie: "#2b2b33", texto: "#e6e6e6", borda: "#9a9aa6", destaque: "#3d4f7a" }
  ];
  var chaveArmazenamento2 = "portugues-puro-web:tema";
  function aplicarTema(tema) {
    const estilo = document.documentElement.style;
    estilo.setProperty("--fundo", tema.fundo);
    estilo.setProperty("--superficie", tema.superficie);
    estilo.setProperty("--texto", tema.texto);
    estilo.setProperty("--borda", tema.borda);
    estilo.setProperty("--destaque", tema.destaque);
    localStorage.setItem(chaveArmazenamento2, tema.nome);
  }
  function temaSalvo() {
    const nome = localStorage.getItem(chaveArmazenamento2);
    return temas.find((tema) => tema.nome === nome) ?? temas[0];
  }

  // fontes/index.ts
  var letras = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  var Aplicacao = class {
    constructor() {
      this.documentos = new GerenciadorDocumentos();
      this.executor = new ExecutorWeb();
      this.barraMenus = this.elemento("barra-menus");
      this.estado = this.elemento("estado");
      this.menuSuspenso = this.elemento("menu-suspenso");
      this.editor = this.elemento("editor");
      this.painelSaida = this.elemento("painel-saida");
      this.saida = this.elemento("saida");
      this.abas = this.elemento("abas");
      this.seletorArquivo = this.elemento("seletor-arquivo");
      aplicarTema(temaSalvo());
      this.comandos = this.criarComandos();
      this.montarBarraMenus();
      this.ligarEventos();
      this.mostrarDocumentoAtivo();
    }
    /**
     * Os comandos de cada menu. Cada comando fica no menu da letra com que começa,
     * como no CAL-4700, onde os menus seguem o alfabeto.
     * @returns Os comandos agrupados pela letra.
     */
    criarComandos() {
      const lista = [
        { rotulo: "Abra um arquivo...", atalho: "Ctrl+O", acao: () => this.seletorArquivo.click() },
        { rotulo: "Ajuda (instru\xE7\xF5es)", acao: () => this.abrirDocumento(instrucoes.nome, instrucoes.codigo) },
        { rotulo: "Copie", atalho: "Ctrl+C", acao: () => this.copiar(false) },
        { rotulo: "Corte", atalho: "Ctrl+X", acao: () => this.copiar(true) },
        { rotulo: "Cole", atalho: "Ctrl+V", acao: () => this.colar() },
        { rotulo: "Execute o programa", atalho: "Ctrl+Enter", acao: () => this.executar() },
        ...exemplos.map((exemplo) => ({
          rotulo: `Exemplo: ${exemplo.nome}`,
          acao: () => this.abrirDocumento(exemplo.nome, exemplo.codigo)
        })),
        { rotulo: "Feche o documento", atalho: "Alt+W", acao: () => this.fecharDocumento() },
        { rotulo: "Interrompa o programa", atalho: "Esc", acao: () => this.interromper() },
        { rotulo: "Limpe a sa\xEDda", acao: () => this.limparSaida() },
        { rotulo: "Novo documento", atalho: "Alt+N", acao: () => this.abrirDocumento(this.documentos.nomeLivre(), "") },
        { rotulo: "Oculte a sa\xEDda", acao: () => this.painelSaida.hidden = true },
        { rotulo: "Renomeie o documento...", acao: () => this.renomearDocumento() },
        { rotulo: "Salve no computador", atalho: "Ctrl+S", acao: () => this.salvarNoComputador() },
        { rotulo: "Selecione tudo", atalho: "Ctrl+A", acao: () => this.editor.select() }
      ];
      const comandos = /* @__PURE__ */ new Map();
      for (const comando of lista) {
        const letra = comando.rotulo[0].toUpperCase();
        comandos.set(letra, [...comandos.get(letra) ?? [], comando]);
      }
      comandos.set("*", temas.map((tema) => ({ rotulo: tema.nome, acao: () => aplicarTema(tema) })));
      return comandos;
    }
    /** Cria os botões de A a Z e o botão "*" da paleta. */
    montarBarraMenus() {
      for (const letra of [...letras, "*"]) {
        const botao = document.createElement("button");
        botao.className = "botao-letra";
        botao.textContent = letra;
        botao.title = letra === "*" ? "Paleta de cores" : `Menu ${letra}`;
        if (!this.comandos.has(letra)) botao.classList.add("vazio");
        botao.addEventListener("click", (evento) => {
          evento.stopPropagation();
          this.alternarMenu(letra, botao);
        });
        this.barraMenus.appendChild(botao);
      }
    }
    /**
     * Abre o menu de uma letra embaixo do seu botão, ou o fecha se já estiver aberto.
     * @param letra A letra do menu.
     * @param botao O botão da letra, para posicionar o menu.
     */
    alternarMenu(letra, botao) {
      const jaAberto = !this.menuSuspenso.hidden && this.menuSuspenso.dataset.letra === letra;
      this.fecharMenu();
      const comandos = this.comandos.get(letra);
      if (jaAberto || !comandos) return;
      this.menuSuspenso.dataset.letra = letra;
      this.menuSuspenso.replaceChildren(...comandos.map((comando) => {
        const item = document.createElement("button");
        item.className = "item-menu";
        item.innerHTML = '<span></span><span class="atalho"></span>';
        item.children[0].textContent = comando.rotulo;
        item.children[1].textContent = comando.atalho ?? "";
        item.addEventListener("click", () => {
          this.fecharMenu();
          comando.acao();
          this.editor.focus();
        });
        return item;
      }));
      const posicao = botao.getBoundingClientRect();
      this.menuSuspenso.style.left = `${posicao.left}px`;
      this.menuSuspenso.style.top = `${posicao.bottom + 4}px`;
      this.menuSuspenso.hidden = false;
      botao.classList.add("aberto");
    }
    fecharMenu() {
      this.menuSuspenso.hidden = true;
      this.barraMenus.querySelectorAll(".aberto").forEach((botao) => botao.classList.remove("aberto"));
    }
    /** Liga os eventos do editor, do teclado e do seletor de arquivos. */
    ligarEventos() {
      document.addEventListener("click", () => this.fecharMenu());
      this.editor.addEventListener("input", () => {
        this.documentos.atualizarTexto(this.editor.value);
        this.atualizarEstado();
      });
      for (const evento of ["keyup", "click", "select", "focus"]) {
        this.editor.addEventListener(evento, () => this.atualizarEstado());
      }
      this.editor.addEventListener("copy", () => this.avisar("texto copiado"));
      this.editor.addEventListener("cut", () => this.avisar("texto recortado"));
      this.editor.addEventListener("paste", () => this.avisar("texto colado"));
      document.addEventListener("keydown", (evento) => this.aoPressionarTecla(evento));
      this.seletorArquivo.addEventListener("change", async () => {
        const arquivo = this.seletorArquivo.files?.[0];
        if (!arquivo) return;
        this.abrirDocumento(arquivo.name.replace(/\.pop$/i, ""), await this.lerArquivo(arquivo));
        this.seletorArquivo.value = "";
      });
    }
    /**
     * Trata os atalhos de teclado.
     * Ctrl+N e Ctrl+W são do navegador e não podem ser usados; por isso, Alt+N e Alt+W.
     * @param evento O evento de teclado.
     */
    aoPressionarTecla(evento) {
      const ctrl = evento.ctrlKey || evento.metaKey;
      const tecla = evento.key.toLowerCase();
      const atalhos = [
        [ctrl && tecla === "enter" || evento.key === "F5", () => this.executar()],
        [ctrl && tecla === "s", () => this.salvarNoComputador()],
        [ctrl && tecla === "o", () => this.seletorArquivo.click()],
        [evento.altKey && tecla === "n", () => this.abrirDocumento(this.documentos.nomeLivre(), "")],
        [evento.altKey && tecla === "w", () => this.fecharDocumento()],
        [evento.key === "Escape", () => this.menuSuspenso.hidden ? this.interromper() : this.fecharMenu()],
        [evento.key === "Tab" && document.activeElement === this.editor, () => this.inserirTexto("  ")]
      ];
      const atalho = atalhos.find(([condicao]) => condicao);
      if (!atalho) return;
      evento.preventDefault();
      atalho[1]();
    }
    /** Mostra o documento ativo no editor e redesenha as abas. */
    mostrarDocumentoAtivo() {
      this.editor.value = this.documentos.ativo.texto;
      this.editor.setSelectionRange(0, 0);
      this.editor.scrollTop = 0;
      this.montarAbas();
      this.atualizarEstado();
      this.editor.focus();
    }
    /** Desenha as abas da parte de baixo da tela: uma por documento, mais as vazias. */
    montarAbas() {
      const abas = [];
      for (let indice = 0; indice < maximoDocumentos; indice++) {
        const documento = this.documentos.documentos[indice];
        const aba = document.createElement("button");
        aba.className = "aba";
        if (documento) {
          aba.textContent = documento.nome;
          aba.title = documento.nome;
          aba.classList.toggle("ativa", documento.id === this.documentos.ativo.id);
          aba.addEventListener("click", () => {
            this.documentos.ativar(documento.id);
            this.mostrarDocumentoAtivo();
          });
        } else {
          aba.disabled = true;
        }
        abas.push(aba);
      }
      this.abas.replaceChildren(...abas);
    }
    /**
     * Abre um documento novo (ou ativa um já aberto com o mesmo nome).
     * @param nome O nome do documento.
     * @param texto O conteúdo inicial.
     */
    abrirDocumento(nome, texto) {
      if (!this.documentos.abrir(nome, texto)) {
        this.avisar(`no m\xE1ximo ${maximoDocumentos} documentos abertos`);
        return;
      }
      this.mostrarDocumentoAtivo();
    }
    fecharDocumento() {
      this.documentos.fecharAtivo();
      this.mostrarDocumentoAtivo();
    }
    renomearDocumento() {
      const nome = prompt("Novo nome do documento:", this.documentos.ativo.nome)?.trim();
      if (!nome) return;
      this.documentos.renomear(nome);
      this.montarAbas();
    }
    /** Executa o documento ativo e mostra o que ele escreve no painel de saída. */
    executar() {
      this.limparSaida();
      this.painelSaida.hidden = false;
      this.painelSaida.classList.add("executando");
      this.avisar("executando...", 0);
      this.executor.executar(
        this.editor.value,
        (texto) => this.escreverSaida(texto, "texto"),
        (erro) => this.escreverErro(erro),
        (duracaoMs) => {
          this.painelSaida.classList.remove("executando");
          this.avisar(`conclu\xEDdo em ${duracaoMs} ms`);
        }
      );
    }
    interromper() {
      if (!this.executor.executando) return;
      this.executor.interromper();
      this.painelSaida.classList.remove("executando");
      this.escreverSaida("Programa interrompido.", "aviso");
      this.avisar("programa interrompido");
    }
    limparSaida() {
      this.saida.replaceChildren();
    }
    /**
     * Acrescenta uma linha ao painel de saída.
     * @param texto O texto a mostrar.
     * @param classe A classe CSS da linha: "texto", "erro" ou "aviso".
     * @returns O elemento criado.
     */
    escreverSaida(texto, classe) {
      const linha = document.createElement("div");
      linha.className = classe;
      linha.textContent = texto;
      this.saida.appendChild(linha);
      this.saida.scrollTop = this.saida.scrollHeight;
      return linha;
    }
    /**
     * Mostra um erro no painel de saída. Clicar nele leva o cursor à linha do erro.
     * @param erro O erro a mostrar.
     */
    escreverErro(erro) {
      const local = erro.linha ? `linha ${erro.linha}: ` : "";
      const linha = this.escreverSaida(`${local}${erro.mensagem}`, "erro");
      if (erro.linha) {
        linha.classList.add("com-linha");
        linha.addEventListener("click", () => this.irParaLinha(erro.linha));
      }
    }
    /**
     * Seleciona uma linha do editor.
     * @param numero O número da linha, contado a partir de 1.
     */
    irParaLinha(numero) {
      const linhas = this.editor.value.split("\n");
      const inicio = linhas.slice(0, numero - 1).reduce((total, linha) => total + linha.length + 1, 0);
      this.editor.focus();
      this.editor.setSelectionRange(inicio, inicio + (linhas[numero - 1]?.length ?? 0));
      this.atualizarEstado();
    }
    /**
     * Mostra na barra de estado onde está o cursor: a linha e a coluna, quantas linhas estão
     * selecionadas ou, sem foco, quantas linhas o documento tem.
     */
    atualizarEstado() {
      if (this.mensagemEstado) {
        this.estado.textContent = this.mensagemEstado;
        return;
      }
      const texto = this.editor.value;
      const { selectionStart, selectionEnd } = this.editor;
      const antes = texto.slice(0, selectionStart).split("\n");
      const selecionadas = texto.slice(selectionStart, selectionEnd).split("\n").length;
      if (document.activeElement !== this.editor) {
        const total = texto.split("\n").length;
        this.estado.textContent = `${total} ${total === 1 ? "linha" : "linhas"}`;
      } else if (selecionadas > 1) {
        this.estado.textContent = `${selecionadas} linhas selecionadas`;
      } else {
        this.estado.textContent = `linha ${antes.length}, coluna ${antes[antes.length - 1].length + 1}`;
      }
    }
    /**
     * Mostra uma mensagem temporária na barra de estado.
     * @param mensagem A mensagem.
     * @param duracaoMs Por quanto tempo mostrar. Zero mantém a mensagem até a próxima.
     */
    avisar(mensagem, duracaoMs = 2e3) {
      window.clearTimeout(this.temporizadorEstado);
      this.mensagemEstado = mensagem;
      this.atualizarEstado();
      if (duracaoMs > 0) {
        this.temporizadorEstado = window.setTimeout(() => {
          this.mensagemEstado = void 0;
          this.atualizarEstado();
        }, duracaoMs);
      }
    }
    /**
     * Copia (ou recorta) a seleção do editor para a área de transferência.
     * @param recortar Se verdadeiro, remove o texto copiado do editor.
     */
    async copiar(recortar) {
      const { selectionStart, selectionEnd } = this.editor;
      const texto = this.editor.value.slice(selectionStart, selectionEnd);
      if (!texto) return;
      await navigator.clipboard.writeText(texto);
      if (recortar) this.inserirTexto("");
      this.avisar(recortar ? "texto recortado" : "texto copiado");
    }
    async colar() {
      this.inserirTexto(await navigator.clipboard.readText());
      this.avisar("texto colado");
    }
    /**
     * Substitui a seleção do editor por um texto, mantendo o "desfazer" do navegador.
     * @param texto O texto a inserir.
     */
    inserirTexto(texto) {
      this.editor.focus();
      this.editor.setRangeText(texto, this.editor.selectionStart, this.editor.selectionEnd, "end");
      this.editor.dispatchEvent(new Event("input"));
    }
    /** Baixa o documento ativo como um arquivo ".pop". */
    salvarNoComputador() {
      const documento = this.documentos.ativo;
      const endereco = URL.createObjectURL(new Blob([documento.texto], { type: "text/plain;charset=utf-8" }));
      const ligacao = document.createElement("a");
      ligacao.href = endereco;
      ligacao.download = `${documento.nome}.pop`;
      ligacao.click();
      URL.revokeObjectURL(endereco);
      this.avisar("documento salvo");
    }
    /**
     * Lê um arquivo do computador. Arquivos do Português Puro original estão em Windows-1252;
     * por isso, se o texto não for UTF-8 válido, é lido de novo nessa codificação.
     * @param arquivo O arquivo escolhido.
     * @returns O texto do arquivo.
     */
    async lerArquivo(arquivo) {
      const bytes = await arquivo.arrayBuffer();
      try {
        return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
      } catch {
        return new TextDecoder("windows-1252").decode(bytes);
      }
    }
    elemento(id) {
      return document.getElementById(id);
    }
  };
  new Aplicacao();
})();
//# sourceMappingURL=index.js.map
