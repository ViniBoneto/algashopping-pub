import React, { useEffect, useState } from "react";
/* poder-se criar um arq .css (App.css), criar os estilos lá e importá-lo no arq .jsx (como feito no índex) 
    e no App originalmente criado, e colocar o atrib className do comp como "App". No entanto, vamos utilizar 
    uma outra forma q tb se pode estilizar comps em React: styled-components (arqs c/ extensão .styles.js). */
import "./App.css"
// Desestrut serve p/ se importar elems individualmente, s/ precisar importar tds os elems exportados pelo mód
import { Container, Wrapper } from "./App.styles";
import AppHeader from "../app-header";
import AppContainer from "../app-container";
// import Checkbox from "../../shared/checkbox";
import LineChart from "../../shared/linechart";
import ShoppingList from "../shopping-list";
// Qdo se importa um arq q ñ é do tp JS, JSX ou TS, deve-se colocar a extensão, como no JSON abaixo.
import productsMock from "../../mocks/productsList.json"


function App() {

    /* P/ q a app reaja a evtos e interações, é preciso criar um estado p/ ela e manipular as props pertencentes
        a este estado. Este pode ser criado c/ React.useState(), q é um hook p/ criação de estados. Como mód React 
        exporta a func useState(), podemos simplificar importando-a e invocando-a diretamente, como feito aqui.  */
    // const [lettuce, setLettuce] = useState(true); // Getter e setter p/ item alface    

    /* Repete-se o q foi feito p/ o 1º comp checkbox (alface) p/ o 2º (arroz). O estado inicial da prop a compor 
       o estado do comp pode ser passado como param p/ o método useState(). No caso este é vdd p/ alface e falso 
       p/ arroz */ 
    // const [rice, setRice] = useState(); // Getter e setter p/ item arroz  
    
    // Insere no estado do comp uma prop de % de salubridade 
    // const [healthy, setHealthy] = useState(100); // começa c/ 100%
    // const [healthy, setHealthy] = useState(20); // começa c/ 20%

    // Usa hook React.useEffect() p/ exec func callback qdo o comp for montado: programa timer q vai alter vlr 
    //  prop healthy de seu vlr inic (20) p/ 80, após 5 seg
/*     useEffect( function() {
        setTimeout( () => setHealthy(80), 5000 ); // Muda progresso p/ 80% após 5 seg
    } ); */
 
    // 1- CONSTS "CONSTS MSM": COLORS

    // passa cores barras de progresso de modo din, num array de cores
    const colors = ['#62cbc6', '#00abad', '#00b58c', '#006073', '#004d61'];

    // 2- PROPS ESTADO: USESTATE (PRODUCTS & SELPRODUCTS)

    // Comps React ñ reagem a vars/consts soltas. É preciso criar um estado p/ o comp e associá-las a
    //  este estado p/ o comp poder monitorá-las e reagir a sua alt. Abaixo ñ ocorre nd, ao se alter nm 
    //  1º prod lst, pois lst prods ainda ñ está associada ao estado do comp.
    // productsMock.products[0].name = "Batata";

    // É preciso associar o array de prods lidos do arq há uma var de estado do comp, q será manipulada 
    //  c/ métodos getter e setter.
    const [products, setProducts] = useState(productsMock.products); // Inic prop estado c/ lst prods

    // Inicialmente, lst compras usr (sua lista de compras, na col meio) estava c/ msms prods de lst de prods 
    //  disponíveis carregada do arq (prods disp, na col esq), independente de eles estarem sels ou ñ. No próx 
    //  passo, lst compras usr, na col meio, vai mostrar apenas os prods sels (checked == vdd) na lst prods disps 
    //  (esq). Se eles forem novamente dessels (checked voltar a falso), sumirão da lst compras urs. Se forem ressels, 
    //  reaparecerão lá.
    const [selProducts, setSelProducts] = useState([]); // Inic prop estado c/ lst vazia, pois ñ há prods sels, a princípio

    // 3- HOOKS P/ SIMULAR CICLOS VIDA COMP (LIFE CICLE HOOKS): USEEFFECT

    // Método p/ exec uma func callback td vez q comp é criado e inic. Além disso, Se forem passado vlrs na lst de depends 
    //  (array 2º param), o método tb exec a callback td vez q 1 ou + desses vlrs forem alters.
    useEffect( () => {
        // Filtra prods correntemente sels e carrega apenas estes na lst compra usr, na col meio.
        const newSelProducts = products.filter( 
            product  => product.checked // ret novo array só c/ prods sels (checked vdd)
        ); 
        // Atualiza lst prods sels (lst compras usr) apenas c/ aqueles prods q estiverem atualmente sels (prop checked vdd)  
        setSelProducts(newSelProducts);
        // Retirar products de depend, loga apenas 1x ao carregar. Se add products, tb executa td x q clicar num prod numa das lsts
        console.log("Método React.useEffect() executado."); 

    }, [products]); // useEffect invocará este callback td vez q lst prods for alter (products é uma depend do useEffects)
                    // Qdo prop checked de algum prod do array products for mudada, será visto como uma atual da lst pelo React

    // Método handler p/ lidar c/ alter de estado de sel de caixas de sel (checkboxes) associadas aos prods. 
    //  Através dela, o prod associado à caixa clicada, identificado pela prop id, terá o seu estado de sel 
    //  (prop checked) revertido. É necessário declarar este handler aqui no comp App, pois é aqui que as props 
    //  de estado dos comps são definidas e repassadas aos comps filhos.  
    function handleToggle(prodId, prodChecked, prodName){
        // console.log("Produto clicado: ", prodId, prodChecked, prodName);

        // C/ o log acima, sei q ele está executando o tratamento de evto exatamente p/ o prod da checkbox clicada.
        //  C/ isso, posso ret meu estado modif aqui
        
        // Array c/ nova lst prods a subst lst prods anterior. Alter prop de estado comp relativa a lst de prods, 
        //   atrib nova lst.
        // const newProducts = []; 

        // Servirá p/ um remapeamento dos prods. Buscar-se-á p/ um prod c/ um determinado id e se alterará
        //  a sua prop checked (selecionado ou ñ). 
        // Usa paradigma de prog func, isto é, ñ alter a prop no obj prod, mas ret um novo prod c/ as msms props, incluso id, 
        //  p/ isso usa o oper spread (...), a exceção da prop checked q recebe seu inverso (sofre um "toggle"). Este novo 
        //  prod subst o antigo (c/ msm id) no array de prods, ligado ao estado do comp.
        const newProducts = products.map( product => {
/*             if( prodId === product.id ) {
                return {
                    ...product,
                    // apenas inverte vlr (faz um 'toggle'). Então nem é preciso usar param prodChecked
                    checked: !product.checked 
                };
            }
            else // Se ñ for prod a ter vlr checked alterado, apenas ret o msm obj
                return product;
 */
            // Subst if-else p/ oper ternário (?), p/ deixar cód + enxuto
            return ( prodId === product.id ) ? { ...product, checked: !product.checked } : product;
        } );

        setProducts(newProducts);
    }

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
/*
                left={<div>
                    Produtos disponíveis
                    {/* Inserere checkboxes *//*}
                    {/* <Checkbox value={true} title="Alface" /> *//*} {/* checkbox selecionada *//*}

                    {/* Em vez de passar vlr de value na mão (true), passa a prop de estado da app letuce. 
                        Passa tb o cód de tratamento de clique p/ o comp filho (checkbox). 
                        O evto de clique só é tratado qdo se clica no 1º checkbox (alface), pois só ele
                         recebe handler de clique na prop onClick. No 2º (arroz), esta prop ñ foi passada e o
                         clique ñ é tratado *//*}
                    {/* <Checkbox value={lettuce} title="Alface" onClick={ () => window.alert("Clicou em alface!!") } /> *//*} {/* checkbox selecionada *//*}

                    {/* Pode, no cód handler de clique (onClick), invocar-se o setter setLettuce(), p/ inverter o vlr da prop lettuce, 
                      ao qual o 1º checkbox reagirá, refletindo seu novo estado. *//*}
                    <Checkbox value={lettuce} title="Alface" onClick={ () => setLettuce(!lettuce) } />
                    
                    {/* <Checkbox value={false} title="Arroz" /> *//*} {/* checkbox Ñ selecionada *//*}

                    {/* Repete-se o q foi feito p/ o 1º comp checkbox (alface) p/ o 2º (arroz). *//*}
                    <Checkbox value={rice} title="Arroz" onClick={ () => setRice(!rice) } />
                </div>}
*/
                // Subst prods fixos inseridos em col prods disponíveis (Aula 2) p/ comp ShoppingList q representará 
                //  uma lst prods din.
                // left={ <ShoppingList /> }

                // Faz "propificação" comp ShoppingList e passa título lst como prop. Tb passa lst de itens (no caso, prods) 
                //  a serem exibidos na lst via prop (array de objs representando os prods).
                left={ <ShoppingList 
                            title="produtos disponíveis"
                            products={products} // Ñ é necessário q props tenham msms nms mas é considerado boa prática

                            // Método p/ lidar c/ alter de estado (sel e dessel) dos comps checkboxes filhos, associados 
                            // aos prods, a ser invocado qdo eles forem clicados.
                            onToogle={ handleToggle }
                        /> }

                // middle={<div style={{ backgroundColor: 'green' }}>
/*                middle={<div>
                    Sua lista de compras
                    {/* Se inserirmos um outro comp aqui na 2ª col, que tb reaja a prop de estado rice, ao 
                        clicarmos nele e alterarmos o vlr a prop, isso será refletido em ambos os comps, neste 
                        e no da 1ª col. Idem ao clicarmos no comp da 1ª col, pq ambos estão associados e refletem 
                        o vlr da msm prop de estado do comp (rice) *//*}
                    <Checkbox value={rice} title="Outro arroz" onClick={ () => setRice(!rice) } />
                </div>}
*/
                // Repete proc de subst prods fixos inseridos (aula 2) p/ comp ShoppingList na col do meio
                // middle={ <ShoppingList /> }

                // Faz "propificação" comp ShoppingList e passa título lst como prop. Tb passa lst de itens (no caso, prods) 
                //  a serem exibidos na lst via prop (array de objs representando os prods).
                middle={ <ShoppingList 
                            title="sua lista de compras" 
                            // products={products} 

                            // No 2º ShoppingList (sua lst compras, col meio), passa apenas a sublst c/ prods atual sels
                            //  (props checked vdds & checkboxes equivalentes marcadas)
                            products={selProducts} 

                            // Método p/ lidar c/ alter de estado (sel e dessel) dos comps checkboxes filhos, associados 
                            // aos prods, a ser invocado qdo eles forem clicados.
                            onToogle={ handleToggle }                            
                        /> }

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