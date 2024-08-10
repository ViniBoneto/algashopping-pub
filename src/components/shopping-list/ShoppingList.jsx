import React/* , { useEffect } */ from "react";
import { useSelector } from "react-redux";

import { Array, Title, Wrapper } from "./ShoppingList.styles";

import Checkbox from "../../shared/checkbox";

import { selectAllProds, selectSelProds } from "../../store/products/Products.selectors";

// Comps usam pascal case e são funcs q retornam JSX
// Importa-se pacote React pq o comp JSX afinal será transpilado p/ cód JS, criado c/ func React.createElement()
// function ShoppingList() {
/*     return <div>
        Todo: Shopping List
    </div>;
 */

// Próximo passo é a "propificação" do comp ShoppingList, p/ fzr c/ q ele reaja a estado itens (ex: checkbox selecionada 
//   c/ vlr true) e a evtos (ex: clique). Título lst representada p/ ele é passado via prop.
//   Tb passa lst de itens (no caso, prods) a serem exibidos na lst via prop (array de objs representando os prods).
//   ShoppingList tb irá receber o método p/ lidar c/ alteração de estado de seleção (onToogle) de caixa de sel (checkboxes), 
//   como prop, do comp pai. Este será invocado qdo algum comp filho do tp Checkbox receber um evto de clique.

/* C/ Redux, pode-se eliminar "prop drilling" desnecessário: comp App.jsx passa p/ comps filhos 
    ShoppingList.jsx as lsts de prods a serem exibidas, através da prop "products". Como as lsts 
    de prods (geral e de prods sels) já podem ser obtidas diretamente do estado global do Store, 
    via selectors, elas já podem ser obtidas diretamente pelos comps ShoppingList.jsx, s/ serem 
    passadas pelo pai. Estes comps ShoppingList.jsx apenas precisam receber do pai agora uma prop 
    chamada "dispOnlySels", qdo se deve exibir a lst de prods sels pelo usr, ou ñ a receber qdo
    se deve exibir a de prods geral . 
*/
function ShoppingList( { title, /* products */ dispOnlySels, onToogle } ) {

    /*
        P/ ver o prod reducer funcionando, vamos criar uma cte, obter e atrib a esta, através de um seletor, 
            via hook useSelector(), os prods carregados do json e ret pelo redutor de prods. Vamos exibí-los 
            na console, com format de tb, usando console.table(), dentro dum hook useEffect(), cuja depend será
            a lista de prods carregados.

        Pode-se, em lugar de def a func seletora diretamente dentro do hook useSelector(), p/ ret os prods da store,
            criar um arq de funcs seletoras (ou selectors), chamado Products.selectors.js (seguindo o msm padrão de 
            reducers e actions), e lá se def a func seletora. 

        As funcs seletoras (selectors), p/ padrão, devem sempre começar c/ select... No caso, ela chamar-se-á selectAllProds().

        Obs: Após visualização dos prods e valid, cód abaixo pode ser comentado.
    */
    // const productsFromRedux = useSelector(selectAllProds);

    // useEffect( () => console.table(productsFromRedux), [productsFromRedux] );

/* C/ Redux, pode-se eliminar "prop drilling" desnecessário: comp App.jsx passa p/ comps filhos 
    ShoppingList.jsx as lsts de prods a serem exibidas, através da prop "products". Como as lsts 
    de prods (geral e de prods sels) já podem ser obtidas diretamente do estado global do Store, 
    via selectors, elas já podem ser obtidas diretamente pelos comps ShoppingList.jsx, s/ serem 
    passadas pelo pai. Estes comps ShoppingList.jsx apenas precisam receber do pai agora uma prop 
    chamada "dispOnlySels", qdo se deve exibir a lst de prods sels pelo usr, ou ñ a receber qdo
    se deve exibir a de prods geral . 
*/
    const products =  useSelector( dispOnlySels ? selectSelProds : selectAllProds);

    return <Wrapper>
        {/* Título lst */}
        <Title>
            {/* Sua lista de compras: */}

            { title }:
        </Title>
        {/* Lst */}
        <Array>
            {/* Itens lst são comps compartilhados (Shared components) Checkbox */}
            {/* 
            <Checkbox value={true} title="Alface" /* onClick={ () => setLettuce(!lettuce) } */ /*/>
            <Checkbox value={true} title="Arroz" /* onClick={ () => setRice(!rice) } */ /*/>
            */}

            {/* Repetir vários checkboxes p/ testar estouro de área (content overflow) e criação barra rolagem 
             (scroll bar) p/ resolver */}
            {/* 
            <Checkbox value={true} title="Arroz" /* onClick={ () => setRice(!rice) } */ /*/>
            <Checkbox value={true} title="Arroz" /* onClick={ () => setRice(!rice) } */ /*/>
            <Checkbox value={true} title="Arroz" /* onClick={ () => setRice(!rice) } */ /*/>
            <Checkbox value={true} title="Arroz" /* onClick={ () => setRice(!rice) } */ /*/>
            <Checkbox value={true} title="Arroz" /* onClick={ () => setRice(!rice) } */ /*/>
            <Checkbox value={true} title="Arroz" /* onClick={ () => setRice(!rice) } */ /*/>
            <Checkbox value={true} title="Arroz" /* onClick={ () => setRice(!rice) } */ /*/>
            <Checkbox value={true} title="Arroz" /* onClick={ () => setRice(!rice) } */ /*/>
            <Checkbox value={true} title="Arroz" /* onClick={ () => setRice(!rice) } */ /*/>
            <Checkbox value={true} title="Arroz" /* onClick={ () => setRice(!rice) } */ /*/>
            <Checkbox value={true} title="Arroz" /* onClick={ () => setRice(!rice) } */ /*/>
            <Checkbox value={true} title="Arroz" /* onClick={ () => setRice(!rice) } */ /*/>
            <Checkbox value={true} title="Arroz" /* onClick={ () => setRice(!rice) } */ /*/>
            <Checkbox value={true} title="Arroz" /* onClick={ () => setRice(!rice) } */ /*/>
            <Checkbox value={true} title="Arroz" /* onClick={ () => setRice(!rice) } */ /*/>
            <Checkbox value={true} title="Arroz" /* onClick={ () => setRice(!rice) } */ /*/>
            <Checkbox value={true} title="Arroz" /* onClick={ () => setRice(!rice) } */ /*/>
            <Checkbox value={true} title="Arroz" /* onClick={ () => setRice(!rice) } */ /*/>
            */}

            {/* Lê array de prods do arq mock (productsList.json), itera sobre eles, e usa método map() do array, 
                p/ mapeá-los p/ comps JSX do tp Checkbox, exibindo nm deles nos rótulos (campo name) e caixa de txt 
                (chexckbox) selecionada ou ñ, a depender do stat do campo checked (vdd ou falso). 
                
                Em React, o q estiver entre chaves ({}) é conteúdo din, podendo ser exprs JS. No React, pode conter 
                comps JSX tb. React vai buscar map cada prod contido no array p/ um comp JSX, como já mencionado, e 
                vai renderizá-lo. 
                
                Comp Checkbox recebe de comp pai (App) um método handler p/ o evto de alteração de estado de seleção (toogle). 
                Este será invocado no evto de clique do Checkbox, e recebe como params id, estado de seleção (prop checked) e 
                nome (prop name, este último apenas p/ efeito de debug) do prod associado ao comp Checkbox alvo do evto. C/ isto, 
                o estado do prop associado ao Checkbox será revertido (será selecionado se ñ o estiver ou desselecionado, caso 
                contrário).   
                
                É preciso inserir uma chave (key) a em cada Checkbox renderizado, associando-a ao id do prod, p/ q o React possa 
                fazer a correta associação entre comp JSX e o elem DOM equiv na render. Isto evita o seguinte aviso: 
                    Warning: Each child in a list should have a unique "key" prop.
                RETIFICAÇÃO: ñ posso passar a chave (key) do comp pai (ShoppingList) ao filho c/ o msm nm, pois este é um dos nms 
                de props especiais reservadas pelo React. Então passarei como "id" e no filho a associarei a prop esepcial key. 
                Isto evita erro do tp "Special Props Warning".  

                RETIFICAÇÃO 2: Eu estava fazendo a atrib a prop do styled-component Wrapper, a partir do cód do comp 
                Checkbox (arq Checkbox.jsx), o que está errado. O probl foi solucionado ao se alterar cód e passar a prop 
                especial chave (key), associada ao id do prod, no comp Checkbox a partir do comp pai ShoppingList (arq ShoppingList.jsx)
            */}
            {
                products.map( product => 
                    <Checkbox 
                        key={ product.id } //Esta chave ajuda o React a otimizar a render dos elems, ñ precisando fazer o remap entre tds 
                                           //  os comps e os elems no DOM corresp, pois o id único passado a prop especial key já liga ambos.
                        // id={ product.id }
                        // Add um dig verif aleatório ao ID p/ testar se aviso de chave repetida (Warning: Each child in a list 
                        //  should have a unique "key" prop) some
                        // id={ product.id + ( Math.random() * 10 ).toFixed() }
                        // id={ product.id.toString() + Date.now().toString() }
                        value={ product.checked }
                        title={ product.name }
                        onClick={ () => onToogle( product.id, product.checked, product.name ) }
                    />
                )
            }
        </Array>
    </Wrapper>;
}

// No arq index.js precisa usar chaves em volta de termo default - export { default } from... - pois lá 
//  estamos desestrut o obj representando o mód ref após o from (ex: "./ShoppingList") e ret o ele default 
//  deste. Aqui ñ precisamos usar chaves, pois estamos exportando um comp definido no próprio mód (arq).
export default ShoppingList;