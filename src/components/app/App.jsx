import React, { useState } from "react";
/* poder-se criar um arq .css (App.css), criar os estilos lá e importá-lo no arq .jsx (como feito no índex) 
    e no App originalmente criado, e colocar o atrib className do comp como "App". No entanto, vamos utilizar 
    uma outra forma q tb se pode estilizar comps em React: styled-components (arqs c/ extensão .styles.js). */
import "./App.css"
// Desestrut serve p/ se importar elems individualmente, s/ precisar importar tds os elems exportados pelo mód
import { Container, Wrapper } from "./App.styles";
import AppHeader from "../app-header";
import AppContainer from "../app-container";
import Checkbox from "../../shared/checkbox";

function App() {

    /* P/ q a app reaja a evtos e interações, é preciso criar um estado p/ ela e manipular as props pertencentes
        a este estado. Este pode ser criado c/ React.useState(), q é um hook p/ criação de estados. Como mód React 
        exporta a func useState(), podemos simplificar importando-a e invocando-a diretamente, como feito aqui.  */
    const [lettuce, setLettuce] = useState(true); // Getter e setter p/ item alface    

    /* Repete-se o q foi feito p/ o 1º comp checkbox (alface) p/ o 2º (arroz). O estado inicial da prop a compor 
       o estado do comp pode ser passado como param p/ o método useState(). No caso este é vdd p/ alface e falso 
       p/ arroz */ 
    const [rice, setRice] = useState(); // Getter e setter p/ item arroz    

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
            // BG colors foi apenas p/ localizar e alinhar cols grid. Após isso, pode-se retirar (comentar)
                // left={<div style={{ backgroundColor: 'red' }}>
                left={<div>
                    Produtos disponíveis
                    {/* Inserere checkboxes */}
                    {/* <Checkbox value={true} title="Alface" /> */} {/* checkbox selecionada */}

                    {/* Em vez de passar vlr de value na mão (true), passa a prop de estado da app letuce. 
                        Passa tb o cód de tratamento de clique p/ o comp filho (checkbox). 
                        O evto de clique só é tratado qdo se clica no 1º checkbox (alface), pois só ele
                         recebe handler de clique na prop onClick. No 2º (arroz), esta prop ñ foi passada e o
                         clique ñ é tratado */}
                    {/* <Checkbox value={lettuce} title="Alface" onClick={ () => window.alert("Clicou em alface!!") } /> */} {/* checkbox selecionada */}

                    {/* Pode, no cód handler de clique (onClick), invocar-se o setter setLettuce(), p/ inverter o vlr da prop lettuce, 
                      ao qual o 1º checkbox reagirá, refletindo seu novo estado. */}
                    <Checkbox value={lettuce} title="Alface" onClick={ () => setLettuce(!lettuce) } />
                    
                    {/* <Checkbox value={false} title="Arroz" /> */} {/* checkbox Ñ selecionada */}

                    {/* Repete-se o q foi feito p/ o 1º comp checkbox (alface) p/ o 2º (arroz). */}
                    <Checkbox value={rice} title="Arroz" onClick={ () => setRice(!rice) } />
                </div>}

                // middle={<div style={{ backgroundColor: 'green' }}>
                middle={<div>
                    Sua lista de compras
                </div>}

                // right={<div style={{ backgroundColor: 'blue' }}>
                right={<div>
                    Estatísticas
                </div>}
            />
        </Container>
    </Wrapper>;
}

export default App;