/** Uma paleta de cores da tela, escolhida pelo botão "*". */
export interface TemaInterface {
    /** O nome mostrado na paleta. */
    nome: string;
    /** A cor de fundo da tela. */
    fundo: string;
    /** A cor de fundo dos botões, abas e caixas. */
    superficie: string;
    /** A cor do texto. */
    texto: string;
    /** A cor das bordas. */
    borda: string;
    /** A cor de seleção e destaque. */
    destaque: string;
}
