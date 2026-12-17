import { TemaInterface } from './interfaces';

/** As paletas oferecidas pelo botão "*". A primeira é a padrão, inspirada no CAL-4700. */
export const temas: TemaInterface[] = [
    { nome: 'Cinza clássico', fundo: '#dedede', superficie: '#ffffff', texto: '#1a1a1a', borda: '#1a1a1a', destaque: '#bcd4f0' },
    { nome: 'Papel', fundo: '#f4ecd8', superficie: '#fffaf0', texto: '#3b2f22', borda: '#3b2f22', destaque: '#e8d39a' },
    { nome: 'Lousa', fundo: '#26332b', superficie: '#33443a', texto: '#e8efe9', borda: '#e8efe9', destaque: '#4f6b5a' },
    { nome: 'Noite', fundo: '#1e1e24', superficie: '#2b2b33', texto: '#e6e6e6', borda: '#9a9aa6', destaque: '#3d4f7a' },
];

const chaveArmazenamento = 'portugues-puro-web:tema';

/**
 * Aplica uma paleta à página, pelas variáveis CSS, e lembra a escolha.
 * @param tema A paleta a aplicar.
 */
export function aplicarTema(tema: TemaInterface): void {
    const estilo = document.documentElement.style;
    estilo.setProperty('--fundo', tema.fundo);
    estilo.setProperty('--superficie', tema.superficie);
    estilo.setProperty('--texto', tema.texto);
    estilo.setProperty('--borda', tema.borda);
    estilo.setProperty('--destaque', tema.destaque);
    localStorage.setItem(chaveArmazenamento, tema.nome);
}

/**
 * Devolve a paleta escolhida na última visita, ou a padrão.
 * @returns A paleta a usar.
 */
export function temaSalvo(): TemaInterface {
    const nome = localStorage.getItem(chaveArmazenamento);
    return temas.find(tema => tema.nome === nome) ?? temas[0];
}
