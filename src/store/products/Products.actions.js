/* 
Inserindo prods lst compras em estado global app Alga Shopping, via Redux, & retirando boa parte da lógica 
    da app e tratamento de estados do comp princ App.jsx, p/ deixá-lo menor e + limpo.

Criando arq Products.actions.js: Def ações (actions) e criadores de ações (action creators) prod.

C/ o Redux, subst a lógica de capturar o evto de clique nos checkboxes dos itens e atualizar seus estados de 
    sel e a lst de prods sels, nas props locais de estado do comp, pela uso da lógica do Redux: no evto de clique, 
    envia p/ a store, via func dispatch(), a ação de TOGGLE_PRODUCT, c/ o id do prod clicado. Esta é tratada no 
    redutor de prod (prod reducer), fazendo o que antes era feito nas props de estado do comp (sel ou dessel o prod 
    clicado e atualizada a lst de prods sels).
*/
export function toggleProduct (id) {
    return {
        type: "TOGGLE_PRODUCT",
        payload: id
    };
};