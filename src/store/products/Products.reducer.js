import prodsMock from "../../mocks/productsList.json"

/* 
Inserindo prods lst compras em estado global app Alga Shopping, via Redux, & retirando boa parte da lógica 
    da app e tratamento de estados do comp princ App.jsx, p/ deixá-lo menor e + limpo.

Criando arq Products.reducer.js: Def redutor (reducer) p/ receb/tratamento ações prod & encaminhamento novo 
    estado (state) lst prods p/ store.

Reducer pode ser uma func anônima e, como já visto, recebe estado atual store e a ação (action) disparada, p/
    qual deve reagir, gerando novo estado de acordo.

Como estado a ser tratado neste redutor ref à lst prods, o estado inic (init state) é a lst prods disps, carregada
    do arq productsList.json.
*/

// eslint-disable-next-line import/no-anonymous-default-export
export default function (state = prodsMock.products, action) { // Atrib estado inic à chave json corresp array prods

    switch(action.type) {
        // Trata ação de TOGGLE_PRODUCT, c/ o id do prod clicado no payload: sel ou dessel o prod clicado e atualiza 
        //  a lst de prods sels. Esta nova lst será atualizada no estado da store e será refletida na app.
        case "TOGGLE_PRODUCT":
            return state.map( product => {
                            return ( action.payload === product.id ) ? { ...product, checked: !product.checked } : product;
                    } );

        default:  // default p/ ações inválidas ou ñ mapeadas sempre ret estado atual
            return state;
    }
}