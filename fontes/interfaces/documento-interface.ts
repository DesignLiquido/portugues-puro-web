/** Um documento aberto no editor, mostrado como uma aba na parte de baixo da tela. */
export interface DocumentoInterface {
    /** Identificador único, usado para guardar o documento no navegador. */
    id: string;
    /** O nome mostrado na aba. */
    nome: string;
    /** O código-fonte ou texto do documento. */
    texto: string;
}
