import React from "react";
/* poder-se criar um arq .css (App.css), criar os estilos lá e importá-lo no arq .jsx (como feito no índex) 
    e no App originalmente criado, e colocar o atrib className do comp como "App". No entanto, vamos utilizar 
    uma outra forma q tb se pode estilizar comps em React: styled-components (arqs c/ extensão .styles.js). */
import "./App.css"
// Desestrut serve p/ se importar elems individualmente, s/ precisar importar tds os elems exportados pelo mód
import { Container, Wrapper } from "./App.styles";
import AppHeader from "../app-header";
import AppContainer from "../app-container";

function App() {
/*
    return <div className="App">
        Todo: app
    </div>
*/
    // ret div estilizada pelo styled-component, em vez de div normal
    // Aninha sub-comps (ex: AppHeader) dentro App
    // AppContainer é o grid principal da app. Tem 3 cols (prods disponíveis, sua lst compras e estats), 
    //  q devem ser 3 comps filhos passados como props (esq, centro e dir)
    return <Wrapper> 
        <Container>
            {/* Todo: app */}
            <AppHeader />
            <AppContainer 
                left={<div style={{ backgroundColor: 'red' }}>
                    Produtos disponíveis
                </div>}

                middle={<div style={{ backgroundColor: 'green' }}>
                    Sua lista de compras
                </div>}

                right={<div style={{ backgroundColor: 'blue' }}>
                    Estatísticas
                </div>}
            />
        </Container>
    </Wrapper>;
}

export default App;