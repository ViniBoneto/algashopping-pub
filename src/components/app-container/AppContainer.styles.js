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

    /* Header tem alt 70px. P/ container (main) pegar td restante, deve ter alt 100% do comp pai - 70px header   */
    /* Tam das lsts prods será calc em func do tam do conteiner (main). Ela deverá está restrita a ele e ter uma 
        barra de rolamento (scroll bar) caso nº itens não caiba nesta área, descontando-se tb os paddings sup e inf 
        de 24px cada */
    height: calc( 100% - 70px );
    padding: 24px;
`