import { GerenciadorDocumentos, maximoDocumentos } from './documentos';
import { exemplos, instrucoes } from './exemplos';
import { ExecutorWeb } from './executor-web';
import { ComandoMenuInterface, ErroExecucaoInterface } from './interfaces';
import { aplicarTema, temaSalvo, temas } from './temas';

const letras = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

/**
 * A tela do editor: a barra de menus de A a Z com a barra de estado, o editor,
 * o painel de saída e as abas dos documentos abertos.
 */
class Aplicacao {
    private documentos = new GerenciadorDocumentos();
    private executor = new ExecutorWeb();
    private comandos: Map<string, ComandoMenuInterface[]>;

    private barraMenus = this.elemento('barra-menus');
    private estado = this.elemento('estado');
    private menuSuspenso = this.elemento('menu-suspenso');
    private editor = this.elemento('editor') as HTMLTextAreaElement;
    private painelSaida = this.elemento('painel-saida');
    private saida = this.elemento('saida');
    private abas = this.elemento('abas');
    private seletorArquivo = this.elemento('seletor-arquivo') as HTMLInputElement;

    /** Mensagem temporária da barra de estado, como "texto copiado". */
    private mensagemEstado: string | undefined;
    private temporizadorEstado: number | undefined;

    constructor() {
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
    private criarComandos(): Map<string, ComandoMenuInterface[]> {
        const lista: ComandoMenuInterface[] = [
            { rotulo: 'Abra um arquivo...', atalho: 'Ctrl+O', acao: () => this.seletorArquivo.click() },
            { rotulo: 'Ajuda (instruções)', acao: () => this.abrirDocumento(instrucoes.nome, instrucoes.codigo) },
            { rotulo: 'Copie', atalho: 'Ctrl+C', acao: () => this.copiar(false) },
            { rotulo: 'Corte', atalho: 'Ctrl+X', acao: () => this.copiar(true) },
            { rotulo: 'Cole', atalho: 'Ctrl+V', acao: () => this.colar() },
            { rotulo: 'Execute o programa', atalho: 'Ctrl+Enter', acao: () => this.executar() },
            ...exemplos.map(exemplo => ({
                rotulo: `Exemplo: ${exemplo.nome}`,
                acao: () => this.abrirDocumento(exemplo.nome, exemplo.codigo),
            })),
            { rotulo: 'Feche o documento', atalho: 'Alt+W', acao: () => this.fecharDocumento() },
            { rotulo: 'Interrompa o programa', atalho: 'Esc', acao: () => this.interromper() },
            { rotulo: 'Limpe a saída', acao: () => this.limparSaida() },
            { rotulo: 'Novo documento', atalho: 'Alt+N', acao: () => this.abrirDocumento(this.documentos.nomeLivre(), '') },
            { rotulo: 'Oculte a saída', acao: () => this.painelSaida.hidden = true },
            { rotulo: 'Renomeie o documento...', acao: () => this.renomearDocumento() },
            { rotulo: 'Salve no computador', atalho: 'Ctrl+S', acao: () => this.salvarNoComputador() },
            { rotulo: 'Selecione tudo', atalho: 'Ctrl+A', acao: () => this.editor.select() },
        ];

        const comandos = new Map<string, ComandoMenuInterface[]>();
        for (const comando of lista) {
            const letra = comando.rotulo[0].toUpperCase();
            comandos.set(letra, [...(comandos.get(letra) ?? []), comando]);
        }
        comandos.set('*', temas.map(tema => ({ rotulo: tema.nome, acao: () => aplicarTema(tema) })));
        return comandos;
    }

    /** Cria os botões de A a Z e o botão "*" da paleta. */
    private montarBarraMenus(): void {
        for (const letra of [...letras, '*']) {
            const botao = document.createElement('button');
            botao.className = 'botao-letra';
            botao.textContent = letra;
            botao.title = letra === '*' ? 'Paleta de cores' : `Menu ${letra}`;
            if (!this.comandos.has(letra)) botao.classList.add('vazio');
            botao.addEventListener('click', (evento) => {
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
    private alternarMenu(letra: string, botao: HTMLElement): void {
        const jaAberto = !this.menuSuspenso.hidden && this.menuSuspenso.dataset.letra === letra;
        this.fecharMenu();
        const comandos = this.comandos.get(letra);
        if (jaAberto || !comandos) return;

        this.menuSuspenso.dataset.letra = letra;
        this.menuSuspenso.replaceChildren(...comandos.map(comando => {
            const item = document.createElement('button');
            item.className = 'item-menu';
            item.innerHTML = '<span></span><span class="atalho"></span>';
            item.children[0].textContent = comando.rotulo;
            item.children[1].textContent = comando.atalho ?? '';
            item.addEventListener('click', () => {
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
        botao.classList.add('aberto');
    }

    private fecharMenu(): void {
        this.menuSuspenso.hidden = true;
        this.barraMenus.querySelectorAll('.aberto').forEach(botao => botao.classList.remove('aberto'));
    }

    /** Liga os eventos do editor, do teclado e do seletor de arquivos. */
    private ligarEventos(): void {
        document.addEventListener('click', () => this.fecharMenu());

        this.editor.addEventListener('input', () => {
            this.documentos.atualizarTexto(this.editor.value);
            this.atualizarEstado();
        });
        for (const evento of ['keyup', 'click', 'select', 'focus']) {
            this.editor.addEventListener(evento, () => this.atualizarEstado());
        }
        this.editor.addEventListener('copy', () => this.avisar('texto copiado'));
        this.editor.addEventListener('cut', () => this.avisar('texto recortado'));
        this.editor.addEventListener('paste', () => this.avisar('texto colado'));

        document.addEventListener('keydown', (evento) => this.aoPressionarTecla(evento));

        this.seletorArquivo.addEventListener('change', async () => {
            const arquivo = this.seletorArquivo.files?.[0];
            if (!arquivo) return;
            this.abrirDocumento(arquivo.name.replace(/\.pop$/i, ''), await this.lerArquivo(arquivo));
            this.seletorArquivo.value = '';
        });
    }

    /**
     * Trata os atalhos de teclado.
     * Ctrl+N e Ctrl+W são do navegador e não podem ser usados; por isso, Alt+N e Alt+W.
     * @param evento O evento de teclado.
     */
    private aoPressionarTecla(evento: KeyboardEvent): void {
        const ctrl = evento.ctrlKey || evento.metaKey;
        const tecla = evento.key.toLowerCase();
        const atalhos: [boolean, () => void][] = [
            [(ctrl && tecla === 'enter') || evento.key === 'F5', () => this.executar()],
            [ctrl && tecla === 's', () => this.salvarNoComputador()],
            [ctrl && tecla === 'o', () => this.seletorArquivo.click()],
            [evento.altKey && tecla === 'n', () => this.abrirDocumento(this.documentos.nomeLivre(), '')],
            [evento.altKey && tecla === 'w', () => this.fecharDocumento()],
            [evento.key === 'Escape', () => this.menuSuspenso.hidden ? this.interromper() : this.fecharMenu()],
            [evento.key === 'Tab' && document.activeElement === this.editor, () => this.inserirTexto('  ')],
        ];
        const atalho = atalhos.find(([condicao]) => condicao);
        if (!atalho) return;
        evento.preventDefault();
        atalho[1]();
    }

    /** Mostra o documento ativo no editor e redesenha as abas. */
    private mostrarDocumentoAtivo(): void {
        this.editor.value = this.documentos.ativo.texto;
        this.editor.setSelectionRange(0, 0);
        this.editor.scrollTop = 0;
        this.montarAbas();
        this.atualizarEstado();
        this.editor.focus();
    }

    /** Desenha as abas da parte de baixo da tela: uma por documento, mais as vazias. */
    private montarAbas(): void {
        const abas: HTMLElement[] = [];
        for (let indice = 0; indice < maximoDocumentos; indice++) {
            const documento = this.documentos.documentos[indice];
            const aba = document.createElement('button');
            aba.className = 'aba';
            if (documento) {
                aba.textContent = documento.nome;
                aba.title = documento.nome;
                aba.classList.toggle('ativa', documento.id === this.documentos.ativo.id);
                aba.addEventListener('click', () => {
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
    private abrirDocumento(nome: string, texto: string): void {
        if (!this.documentos.abrir(nome, texto)) {
            this.avisar(`no máximo ${maximoDocumentos} documentos abertos`);
            return;
        }
        this.mostrarDocumentoAtivo();
    }

    private fecharDocumento(): void {
        this.documentos.fecharAtivo();
        this.mostrarDocumentoAtivo();
    }

    private renomearDocumento(): void {
        const nome = prompt('Novo nome do documento:', this.documentos.ativo.nome)?.trim();
        if (!nome) return;
        this.documentos.renomear(nome);
        this.montarAbas();
    }

    /** Executa o documento ativo e mostra o que ele escreve no painel de saída. */
    private executar(): void {
        this.limparSaida();
        this.painelSaida.hidden = false;
        this.painelSaida.classList.add('executando');
        this.avisar('executando...', 0);

        this.executor.executar(
            this.editor.value,
            texto => this.escreverSaida(texto, 'texto'),
            erro => this.escreverErro(erro),
            duracaoMs => {
                this.painelSaida.classList.remove('executando');
                this.avisar(`concluído em ${duracaoMs} ms`);
            },
        );
    }

    private interromper(): void {
        if (!this.executor.executando) return;
        this.executor.interromper();
        this.painelSaida.classList.remove('executando');
        this.escreverSaida('Programa interrompido.', 'aviso');
        this.avisar('programa interrompido');
    }

    private limparSaida(): void {
        this.saida.replaceChildren();
    }

    /**
     * Acrescenta uma linha ao painel de saída.
     * @param texto O texto a mostrar.
     * @param classe A classe CSS da linha: "texto", "erro" ou "aviso".
     * @returns O elemento criado.
     */
    private escreverSaida(texto: string, classe: string): HTMLElement {
        const linha = document.createElement('div');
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
    private escreverErro(erro: ErroExecucaoInterface): void {
        const local = erro.linha ? `linha ${erro.linha}: ` : '';
        const linha = this.escreverSaida(`${local}${erro.mensagem}`, 'erro');
        if (erro.linha) {
            linha.classList.add('com-linha');
            linha.addEventListener('click', () => this.irParaLinha(erro.linha!));
        }
    }

    /**
     * Seleciona uma linha do editor.
     * @param numero O número da linha, contado a partir de 1.
     */
    private irParaLinha(numero: number): void {
        const linhas = this.editor.value.split('\n');
        const inicio = linhas.slice(0, numero - 1).reduce((total, linha) => total + linha.length + 1, 0);
        this.editor.focus();
        this.editor.setSelectionRange(inicio, inicio + (linhas[numero - 1]?.length ?? 0));
        this.atualizarEstado();
    }

    /**
     * Mostra na barra de estado onde está o cursor: a linha e a coluna, quantas linhas estão
     * selecionadas ou, sem foco, quantas linhas o documento tem.
     */
    private atualizarEstado(): void {
        if (this.mensagemEstado) {
            this.estado.textContent = this.mensagemEstado;
            return;
        }
        const texto = this.editor.value;
        const { selectionStart, selectionEnd } = this.editor;
        const antes = texto.slice(0, selectionStart).split('\n');
        const selecionadas = texto.slice(selectionStart, selectionEnd).split('\n').length;

        if (document.activeElement !== this.editor) {
            const total = texto.split('\n').length;
            this.estado.textContent = `${total} ${total === 1 ? 'linha' : 'linhas'}`;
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
    private avisar(mensagem: string, duracaoMs = 2000): void {
        window.clearTimeout(this.temporizadorEstado);
        this.mensagemEstado = mensagem;
        this.atualizarEstado();
        if (duracaoMs > 0) {
            this.temporizadorEstado = window.setTimeout(() => {
                this.mensagemEstado = undefined;
                this.atualizarEstado();
            }, duracaoMs);
        }
    }

    /**
     * Copia (ou recorta) a seleção do editor para a área de transferência.
     * @param recortar Se verdadeiro, remove o texto copiado do editor.
     */
    private async copiar(recortar: boolean): Promise<void> {
        const { selectionStart, selectionEnd } = this.editor;
        const texto = this.editor.value.slice(selectionStart, selectionEnd);
        if (!texto) return;
        await navigator.clipboard.writeText(texto);
        if (recortar) this.inserirTexto('');
        this.avisar(recortar ? 'texto recortado' : 'texto copiado');
    }

    private async colar(): Promise<void> {
        this.inserirTexto(await navigator.clipboard.readText());
        this.avisar('texto colado');
    }

    /**
     * Substitui a seleção do editor por um texto, mantendo o "desfazer" do navegador.
     * @param texto O texto a inserir.
     */
    private inserirTexto(texto: string): void {
        this.editor.focus();
        this.editor.setRangeText(texto, this.editor.selectionStart, this.editor.selectionEnd, 'end');
        this.editor.dispatchEvent(new Event('input'));
    }

    /** Baixa o documento ativo como um arquivo ".pop". */
    private salvarNoComputador(): void {
        const documento = this.documentos.ativo;
        const endereco = URL.createObjectURL(new Blob([documento.texto], { type: 'text/plain;charset=utf-8' }));
        const ligacao = document.createElement('a');
        ligacao.href = endereco;
        ligacao.download = `${documento.nome}.pop`;
        ligacao.click();
        URL.revokeObjectURL(endereco);
        this.avisar('documento salvo');
    }

    /**
     * Lê um arquivo do computador. Arquivos do Português Puro original estão em Windows-1252;
     * por isso, se o texto não for UTF-8 válido, é lido de novo nessa codificação.
     * @param arquivo O arquivo escolhido.
     * @returns O texto do arquivo.
     */
    private async lerArquivo(arquivo: File): Promise<string> {
        const bytes = await arquivo.arrayBuffer();
        try {
            return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
        } catch {
            return new TextDecoder('windows-1252').decode(bytes);
        }
    }

    private elemento(id: string): HTMLElement {
        return document.getElementById(id)!;
    }
}

new Aplicacao();
