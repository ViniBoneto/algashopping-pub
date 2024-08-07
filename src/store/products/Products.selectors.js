/* 
Pode-se, em lugar de def a func seletora diretamente dentro do hook useSelector(), criar arq de funcs seletoras 
    (ou selectors). Este, c/ defs de selectors de prods, será chamado Products.selectors.js (seguindo o msm padrão 
    de reducers e actions). 

As funcs seletoras (selectors), p/ padrão, devem sempre começar c/ select... 
*/

export const selectAllProds = state => state.products;

/*
C/ Redux, retira-se a lógica de sel dos prods selecionados (c/ checkboxes marcados) do estado local do comp (usando 
    hook useEffect e props de estado locais) p/ o estado global c/ Redux: cria-se o selector selectSelProds no arq de 
    selectores de prod (Products.selectors.js) q fará o filtro apenas dos prods sel pelo usr, q antes era feito no comp 
    princ App.jsx.
*/
export const selectSelProds = state => 
    state.products.filter(
        product  => product.checked // ret novo array só c/ prods sels (checked vdd)
    );

/* 
Tb se cria, no arq de selectors de prods, um outro selector p/ atualizar o vlr total da lst de prods sels q, assim como 
    nos outros casos, tb substuirá a lógica local de prop de estado e hooks no comp App.jsx, pela lógica Redux (selector 
    associado ao estado global da app): selectSelProdsTotPrice. 
*/
export const selectSelProdsTotPrice =  state => 
    state.products.filter(product  => product.checked)
        /* .map( product => product.price ) */ // Por questão de desempoenho, excluí este map(), senão passaria 3x pela lst prods
        // Como map acima, q ret só os preços dos prods, foi retirado, p/ questão de desempenho, agora currentValue ñ é + um nº,
        //  mas sim um obj tp prod, então soma-se o vlr acumulado a prop price (preço) de cada obj prod.
        .reduce( (accumulator, currentValue) => accumulator + currentValue.price, 0 /* vlr inic */ );
