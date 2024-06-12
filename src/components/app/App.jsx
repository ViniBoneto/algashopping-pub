import React, { useEffect, useState } from "react";
/* poder-se criar um arq .css (App.css), criar os estilos lá e importá-lo no arq .jsx (como feito no índex) 
    e no App originalmente criado, e colocar o atrib className do comp como "App". No entanto, vamos utilizar 
    uma outra forma q tb se pode estilizar comps em React: styled-components (arqs c/ extensão .styles.js). */
import "./App.css"
// Desestrut serve p/ se importar elems individualmente, s/ precisar importar tds os elems exportados pelo mód
import { Container, Wrapper } from "./App.styles";
import AppHeader from "../app-header";
import AppContainer from "../app-container";
import Checkbox from "../../shared/checkbox";
import LineChart from "../../shared/linechart";

function App() {

    /* P/ q a app reaja a evtos e interações, é preciso criar um estado p/ ela e manipular as props pertencentes
        a este estado. Este pode ser criado c/ React.useState(), q é um hook p/ criação de estados. Como mód React 
        exporta a func useState(), podemos simplificar importando-a e invocando-a diretamente, como feito aqui.  */
    const [lettuce, setLettuce] = useState(true); // Getter e setter p/ item alface    

    /* Repete-se o q foi feito p/ o 1º comp checkbox (alface) p/ o 2º (arroz). O estado inicial da prop a compor 
       o estado do comp pode ser passado como param p/ o método useState(). No caso este é vdd p/ alface e falso 
       p/ arroz */ 
    const [rice, setRice] = useState(); // Getter e setter p/ item arroz  
    
    // Insere no estado do comp uma prop de % de salubridade 
    // const [healthy, setHealthy] = useState(100); // começa c/ 100%
    // const [healthy, setHealthy] = useState(20); // começa c/ 20%

    // Usa hook React.useEffect() p/ exec func callback qdo o comp for montado: programa timer q vai alter vlr 
    //  prop healthy de seu vlr inic (20) p/ 80, após 5 seg
/*     useEffect( function() {
        setTimeout( () => setHealthy(80), 5000 ); // Muda progresso p/ 80% após 5 seg
    } ); */
 
    // passa cores barras de progresso de modo din, num array de cores
    const colors = ['#62cbc6', '#00abad', '#00b58c', '#006073', '#004d61'];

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
                    {/* Se inserirmos um outro comp aqui na 2ª col, que tb reaja a prop de estado rice, ao 
                        clicarmos nele e alterarmos o vlr a prop, isso será refletido em ambos os comps, neste 
                        e no da 1ª col. Idem ao clicarmos no comp da 1ª col, pq ambos estão associados e refletem 
                        o vlr da msm prop de estado do comp (rice) */}
                    <Checkbox value={rice} title="Outro arroz" onClick={ () => setRice(!rice) } />
                </div>}

                // right={<div style={{ backgroundColor: 'blue' }}>
                right={<div>
                    Estatísticas
                        
                    {/* Barra de progresso recebe título (rótulo), cor e porcentagem (tam) din, como props */}
{/*                     <LineChart 
                        color="#09f"
                        title="Saudável"
                        // percentage={80} 
                        /* percentage={20} */ // Diminuindo a % de 80 p/ 20
 /*                       percentage={healthy} // Inic % c/ vlr da prop de salubridade
                        />
 */}                
                    {/* Add d+ barras de progresso e passa suas cores de modo din, num array de cores */}
                    <LineChart color={colors[0]} title="Saudável"         percentage={80} />
                    <LineChart color={colors[1]} title="Não tão saudável" percentage={20} />
                    <LineChart color={colors[2]} title="Limpeza"          percentage={35} />
                    <LineChart color={colors[3]} title="Outros"           percentage={15} />
                </div>}
            />
        </Container>
    </Wrapper>;
}

export default App;