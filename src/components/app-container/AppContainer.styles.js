import styled from "styled-components";

// Elem container é um <main>, Ñ um <div>
// Vamos usar display grid do css, p/ fazer visualização em grid, c/ 3 cols
export const Wrapper = styled.main`
    display: grid;
    /* Grid c/ 3 cols, cada c/ 1 fração (tams iguais). Poderia ser "1fr 1fr 1fr". C/ repeat() fica + compacto */
    grid-template-columns: repeat(3, 1fr);
    /* Espaço entre cols */
    /* grid-column-gap: 24px; */

    /* grid-column-gap está obsoleto. Usar column-gap */
    column-gap: 24px;

    padding: 24px;
`