import styled from "styled-components";

// Wrapper, Array & Title são comps de styled-components e tb devem usar grafia pascal case 

// Div contêiner lst prods
export const Wrapper = styled.div`

`;

// Título descr lst prods (cabeçalho nvl 2), pq o de nvl 1 é refer ao título app.
export const Title = styled.h2`
    // Unidade base/guideline sendo usada é 8, então tam fontes e áreas são múltiplos de 8. 
    //  Alt título = 32 (8x4)
    height: 32px; 
    
    color: #004d61;

    font-size: 18px;
    font-weight: 400; /* P/ padrão fonte h2 é negrito (bold). Este peso ajusta fonte p/ intensidade 
        normal (regular) */
    text-transform: lowercase; /* Td txt sempre minúsculo */
`;

// Lst itens/prods selecionáveis c/ checkbox (array). 
// Itens lst são comps compartilhados (Shared components) Checkbox.
export const Array = styled.div`
    //border: /* 1px */ 2px solid #004d61; // Borda só usada durante desenv, p/ visualizar e delimitar área lst
    
    // Conteiner principal (elem <main>) da app terá 504px, sendo 24px de padding em cada lado, logo área de 
    //  conteúdo terá 504px - 48px = 456px. Título lista (comp Title) terá 32px e a lst em si (comp Array) ocupará
    //  restante. Logo, alt comp Array = 456px - 32px = 424px.
    height: 424px;

    // Cria barra de rolagem (scroll bar) automaticamente no eixo Y (alt), qdo o conteúdo (nº itens) estourar 
    //  alt comp (content overflow)
    overflow-y: auto;
`;