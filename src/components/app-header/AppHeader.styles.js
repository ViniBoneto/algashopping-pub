import styled from "styled-components";

// Daniel (prof. Algaworks) busca sempre seguir padrão de chamar o encapsulador geral (ou + externo) do comp de Wrapper
// Elem AppHeader é um header
export const Wrapper = styled.header`
    height: 70px;

    background-color: #00acae;
    color:  #FFFFFF;

    font-size: 24px;

    /* Borda precisa ficar redonda nos cantos sup esq e dir */
    border-top-right-radius: 20px;
    border-top-left-radius: 20px;    

    // Alinha elems filhos centralizados vert
    display: flex;
    align-items: center;

    // Espaçamentos vert 0 (ñ precisa, elems internos já serão centralizados neste eixo); Espaçamentos horiz 32px 
    padding: 0 32px; 

    // Posso aninhar comps no estilo do styled-components, como se fosse o SASS (Syntactically Awesome Style Sheets)
    // Td span dentro do header do tp Wrapper será estilizado da forma abaixo
    span {
        font-weight: 700;

        margin-left: 8px;
    }
`