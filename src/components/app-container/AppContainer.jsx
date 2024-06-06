import React from "react";
import { Wrapper } from "./AppContainer.styles";

/* Como td o conteúdo principal da app estará dentro da grip representado p/ este comp, o correto em 
    HTML semantico é que ele seja um elem <main>, e não um mero <div>.

    AppContainer tem 3 cols (prods disponíveis, sua lst compras e estats), q devem ser 3 comps filhos 
     passados como props (esq, centro e dir).
*/
function AppContainer( { left, middle, right } ) { // Aplica desestrut de objs p/ buscar props individuais
/*    return <main>
        {/* Todo: grid *//*}

        <div>{left}</div>
        <div>{middle}</div>
        <div>{right}</div>
    </main>;
*/
    // Usa o elem <main> estilizado via styled-components (em AppContainer.styles)
    return <Wrapper>
        <div>{left}</div>
        <div>{middle}</div>
        <div>{right}</div>
    </Wrapper>;

}

export default AppContainer;