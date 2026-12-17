/** Um item de um dos menus de letra (A a Z) da barra superior. */
export interface ComandoMenuInterface {
    /** O texto mostrado no menu. Deve começar pela letra do menu. */
    rotulo: string;
    /** O atalho de teclado mostrado ao lado do rótulo, como "Ctrl+S". Só informativo. */
    atalho?: string;
    /** O que o comando faz quando escolhido. */
    acao: () => void;
}
