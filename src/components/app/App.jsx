// eslint-disable-next-line no-unused-vars
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

/* poder-se criar um arq .css (App.css), criar os estilos lá e importá-lo no arq .jsx (como feito no índex) 
    e no App originalmente criado, e colocar o atrib className do comp como "App". No entanto, vamos utilizar 
    uma outra forma q tb se pode estilizar comps em React: styled-components (arqs c/ extensão .styles.js). */
import "./App.css"
// Desestrut serve p/ se importar elems individualmente, s/ precisar importar tds os elems exportados pelo mód
import { Container, Wrapper } from "./App.styles";

import LineChart from "../../shared/linechart";

import AppHeader from "../app-header";
import AppContainer from "../app-container";
// import Checkbox from "../../shared/checkbox";
import ShoppingList from "../shopping-list";
import Calculator from "../Calculator";

import extractPercentage from "../../utils/extractPercentage"

// Qdo se importa um arq q ñ é do tp JS, JSX ou TS, deve-se colocar a extensão, como no JSON abaixo.
// import productsMock from "../../mocks/productsList.json"
import { selectAllProds, selectSelProds, selectSelProdsTotPrice } from "../../store/products/Products.selectors";
import { toggleProduct } from "../../store/products/Products.actions";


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

    // 2- PROPS ESTADO: USESTATE (PRODUCTS, SELPRODUCTS & TOTPRICE)

    // Comps React ñ reagem a vars/consts soltas. É preciso criar um estado p/ o comp e associá-las a
    //  este estado p/ o comp poder monitorá-las e reagir a sua alt. Abaixo ñ ocorre nd, ao se alter nm 
    //  1º prod lst, pois lst prods ainda ñ está associada ao estado do comp.
    // productsMock.products[0].name = "Batata";

    // É preciso associar o array de prods lidos do arq há uma var de estado do comp, q será manipulada 
    //  c/ métodos getter e setter.
    // const [products, setProducts] = useState(productsMock.products); // Inic prop estado c/ lst prods

    // C/ o uso do Redux, no comp princ da app (App.jsx), subst a lógica de carregar os prods diretamente do 
    //   json pelo selector selectAllProds, q faz este carregamento.
    // eslint-disable-next-line no-unused-vars
    const products = useSelector(selectAllProds);

    // Inicialmente, lst compras usr (sua lista de compras, na col meio) estava c/ msms prods de lst de prods 
    //  disponíveis carregada do arq (prods disp, na col esq), independente de eles estarem sels ou ñ. No próx 
    //  passo, lst compras usr, na col meio, vai mostrar apenas os prods sels (checked == vdd) na lst prods disps 
    //  (esq). Se eles forem novamente dessels (checked voltar a falso), sumirão da lst compras urs. Se forem ressels, 
    //  reaparecerão lá.
    // const [selProducts, setSelProducts] = useState([]); // Inic prop estado c/ lst vazia, pois ñ há prods sels, a princípio

/*
    C/ Redux, retira-se a lógica de sel dos prods selecionados (c/ checkboxes marcados) do estado local do comp (usando 
        hook useEffect e props de estado locais) p/ o estado global c/ Redux: cria-se o selector selectSelProds no arq de 
        selectores de prod (Products.selectors.js) q fará o filtro apenas dos prods sel pelo usr, q antes era feito no comp 
        princ App.jsx.
*/
    const selProducts = useSelector(selectSelProds);

    // Funcionalidade previsão gastos será ret soma da prop price de cada prod da lst de compras, q é justamente o 
    //  somatório dos preços destes. Como o vlr será alter e o comp precisará relfetir esta alter, este somatório 
    //  precisa ser uma prop de estado do comp.
    // const [totPrice, setTotPrice] = useState(0); // inic vlr lst compras c/ 0 pois a princípio ñ há prods nela

/* 
    Tb se cria, no arq de selectors de prods, um outro selector p/ atualizar o vlr total da lst de prods sels q, assim como 
        nos outros casos, tb substuirá a lógica local de prop de estado e hooks no comp App.jsx, pela lógica Redux (selector 
        associado ao estado global da app): selectSelProdsTotPrice. 
*/
    const totPrice = useSelector(selectSelProdsTotPrice);

    // 3- HOOKS P/ SIMULAR CICLOS VIDA COMP (LIFE CICLE HOOKS): USEEFFECT

    // Método p/ exec uma func callback td vez q comp é criado e inic. Além disso, Se forem passado vlrs na lst de depends 
    //  (array 2º param), o método tb exec a callback td vez q 1 ou + desses vlrs forem alters.

    // C/ Redux, retira-se a lógica de sel dos prods selecionados (c/ checkboxes marcados) do estado local do comp e se coloca
    //     no estado global do Redux. C/ isto, hook useEffect abaixo pode ser comentado.    
/*
    useEffect( () => {
        // Filtra prods correntemente sels e carrega apenas estes na lst compra usr, na col meio.
        const newSelProducts = products.filter( 
            product  => product.checked // ret novo array só c/ prods sels (checked vdd)
        ); 
        // Atualiza lst prods sels (lst compras usr) apenas c/ aqueles prods q estiverem atualmente sels (prop checked vdd)  
        setSelProducts(newSelProducts);
        // Retirar products de depend, loga apenas 1x ao carregar. Se add products, tb executa td x q clicar num prod numa das lsts
        console.log("Método React.useEffect() executado, c/ array products como dependência."); 

    }, [products]); // useEffect invocará este callback td vez q lst prods for alter (products é uma depend do useEffects)
                    // Qdo prop checked de algum prod do array products for mudada, será visto como uma atual da lst pelo React
*/

    // C/ Redux, retira-se a lógica de soma vlr tot dos prods selecionados (c/ checkboxes marcados) do estado local do comp e se coloca
    //     no estado global da app (store), acessando-o atraveś de um selector. C/ isto, hook useEffect abaixo pode ser comentado.    
/*
    // Previsão vlr tot lst compras vai se alterando conforme lst prods sels for sendo modif, isto é, prods forem sendo sel ou rem 
    //  e add ou rem da lst. Este recalc da prop totPrice poderia ser feito no hook useEffect() acima, logo após a invocação da func 
    //  setter setSelProducts(), q funcionaria bem. No entanto, ñ seria uma boa prática de prog. O + correto é criar um outro hook
    //  useEffect(), passando array selProducts como depend deste e nele se fazer o recalc da prop totPrice (abaixo). 
    useEffect( () => {
        console.log("Método React.useEffect() nº II executado, c/ array selProducts como dependência."); 

        // Vlr tot lst compras até o momento é soma prop price de cada prod sel p/ lst, q é o somatório dos preços destes.
        // Array prods sels será mapeado p/ um novo array apenas c/ os preços destes, p/ aí serem somados.
        // Como esta é uma const local, q só faz parte deste escopo e contxt, pode-se colocar um nm + simples, como apenas "total".
        const total = selProducts.map( product => product.price )
            .reduce( (accumulator, currentValue) => accumulator + currentValue, 0 /* vlr inic */ /* );

        setTotPrice(total); // Atualiza previsão tot preço lst compras 
    }, [selProducts]); // Toda x q lst de prods sels for alter, hook invocará func callback
*/
    // 4- C/ A INTRO DO REDUX, USA HOOK USEDISPATCH, QUE RETORNA A FUNÇÃO DE DESPACHO DO ARMAZENAMENTO REDUX.
    const dispatch = useDispatch();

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
/*        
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
 */ /*

            // Subst if-else p/ oper ternário (?), p/ deixar cód + enxuto
            return ( prodId === product.id ) ? { ...product, checked: !product.checked } : product;
        } );

        setProducts(newProducts);
*/

/* 
    C/ uso do Redux, subst a lógica de capturar o evto de clique nos checkboxes dos itens e atualizar seus estados 
        de sel e a lst de prods sels, nas props locais de estado do comp, pela uso da lógica do Redux: no evto de 
        clique, envia p/ a store, via func dispatch(), a ação de TOGGLE_PRODUCT, c/ o id do prod clicado no payload. 
        Esta é tratada no redutor de prod (prod reducer), fazendo o que antes era feito nas props de estado do comp 
        (sel ou dessel o prod clicado e atualiza a lst de prods sels).
*/
        dispatch( toggleProduct( prodId ) );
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

                        /* C/ Redux, pode-se eliminar "prop drilling" desnecessário: comp App.jsx passa p/ comps filhos 
                            ShoppingList.jsx as lsts de prods a serem exibidas, através da prop "products". Como as lsts 
                            de prods (geral e de prods sels) já podem ser obtidas diretamente do estado global do Store, 
                            via selectors, elas já podem ser obtidas diretamente pelos comps ShoppingList.jsx, s/ serem 
                            passadas pelo pai. Estes comps ShoppingList.jsx apenas precisam receber do pai agora uma prop 
                            chamada "dispOnlySels", qdo se deve exibir a lst de prods sels pelo usr, ou ñ a receber qdo
                            se deve exibir a de prods geral . 
                        */
                            // products={products} // Ñ é necessário q props tenham msms nms mas é considerado boa prática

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

                        /* C/ Redux, pode-se eliminar "prop drilling" desnecessário: comp App.jsx passa p/ comps filhos 
                            ShoppingList.jsx as lsts de prods a serem exibidas, através da prop "products". Como as lsts 
                            de prods (geral e de prods sels) já podem ser obtidas diretamente do estado global do Store, 
                            via selectors, elas já podem ser obtidas diretamente pelos comps ShoppingList.jsx, s/ serem 
                            passadas pelo pai. Estes comps ShoppingList.jsx apenas precisam receber do pai agora uma prop 
                            chamada "dispOnlySels", qdo se deve exibir a lst de prods sels pelo usr, ou ñ a receber qdo
                            se deve exibir a de prods geral . 
                        */                            
                            // No 2º ShoppingList (sua lst compras, col meio), passa apenas a sublst c/ prods atual sels
                            //  (props checked vdds & checkboxes equivalentes marcadas)
                            // products={selProducts} 

                            dispOnlySels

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
                    {/* Add d+ barras de progresso e passa suas cores de modo din, num array de cores 

                        Subst as % fixas, apenas p/ tst, pelas calcs p/ cada categ, dentro da lst de prods, 
                         pela func util importada extractPercentage().

                        Percent de cada categ será calc em func do tot de prods sel na lst (array) do usr (100%) 
                         e o tot de prods p/ cada categ na lst (x%). 
                         
                        Categs associadas aos prods são dadas pelo array de tags, associado a cada um.
                    */}
                    <LineChart 
                        color={colors[0]} 
                        title="Saudável"         
                        // percentage={80} 

                        // Calc % de prods saudáveis (c/ tag "healthy") na lst
                        percentage={ extractPercentage( 
                            selProducts.length, 
                            selProducts.length > 0 ? selProducts.filter( 
                                prod => prod.tags.includes( "healthy" ) 
                            ).length : 0,
                            "Saudável"
                        ) }
                    />
                    <LineChart 
                        color={colors[1]} 
                        title="Não tão saudável" 
                        // percentage={20} 

                        // Calc % de prods ñ tão saudáveis (c/ tag "junk") na lst
                        percentage={ extractPercentage( 
                            selProducts.length, 
                            selProducts.length > 0 ? selProducts.filter( 
                                prod => prod.tags.includes( "junk" ) 
                            ).length : 0,
                            "Não tão saudável"
                        ) }
                    />
                    <LineChart 
                        color={colors[2]} 
                        title="Limpeza"          
                        // percentage={35} 

                        // Calc % de prods limpeza (c/ tag "cleaning") na lst
                        percentage={ extractPercentage( 
                            selProducts.length, 
                            selProducts.length > 0 ? selProducts.filter( 
                                prod => prod.tags.includes( "cleaning" ) 
                            ).length : 0,
                            "Limpeza"
                        ) }
                    />
                    <LineChart 
                        color={colors[3]} 
                        title="Outros"           
                        // percentage={15} 

                        // Calc % de prods tp outros (c/ tag "others") na lst
                        percentage={ extractPercentage( 
                            selProducts.length, 
                            selProducts.length > 0 ? selProducts.filter( 
                                prod => prod.tags.includes( "others" ) 
                            ).length : 0,
                            "Outros"
                        ) }
                    />

                     {/* Criando abaixo painel (<div>) c/ vlr previsto lst compras. Como a estilização dele é relativ 
                          simples, optou-se p/ fazê-la aqui inline msm e p/ ñ se usar styled-components. Esta técnica 
                          de estilização chama-se CSS JS. 
                          
                          Deve-se usar camelcase p/ props c/ nms compostos, diferente do q ocorre em CSS normal. */}
                    <div style={{ marginTop: 12 }}> 
                        <h2 style={{ fontWeight: 400/* peso fonte normal ou reg */, fontSize: 12, color:"#00364a" }}>
                            previsão de gastos:
                        </h2>
                        <div style={{ fontSize: 24 }}>
                            {/* {totPrice} */}

                            {/* Usa método Number.prototype.toLocaleString(), nova versão, c/ novos params (locales, options) 
                                 p/ format vlr p/ str em R$ e em pt-br. */}
                            { totPrice.toLocaleString("pt-BR",  { style: "currency", currency: "BRL" }) }
                        </div>

                        {/* Criando ações de soma e subtr calc na app p/ tst Redux: 
                                No comp princ app (App.jsx), cria-se 2 <input type="text"> p/ se inserir os params/nºs (a e b) 
                                 a serem somados ou subtrs. 
                        */}
                        {/* <input type="text" placeholder="a" />
                        <input type="text" placeholder="b" /> */}

                        {/* Cria-se tb 2 btns (<button>), um p/ disparar ação somar params e outro p/ disparar ação subtr params. */}
                        {/* <button>somar</button>
                        <button>subtrair</button> */}

                        {/* Cria-se tb <div> p/ exibir result soma/subtr. */}
                        {/* <div>
                            Resutado:
                        </div> */}

                        {/* Criando um novo comp chamado Calculator.jsx em "src/components/" e movendo o cód de calc, feito acima, 
                             p/ lá. Então importo e incluo este comp em App.jsx. C/ isso, App.jsx fica + limpo (tb é + conceitualmente
                             correto) e visualmente ñ altera nada. 
                        */}
                        <Calculator />                        
                    </div>
                </div>}
            />
        </Container>
    </Wrapper>;
}

export default App;