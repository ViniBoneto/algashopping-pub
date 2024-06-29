import React from "react";
import { Indicator, Wrapper } from "./Checkbox.styles";

// Checkbox da app vai ser um <div> e Ñ um <input type=checkbox>
/* function Checkbox() {
    return <div>
        Checkbox
    </div>;
}
 */

/* Wrapper: <div> estilizado p/ styled-components */
// Prop value indica se checkbox tá selecionada (vdd) ou não (falso). Prop title indica rótulo a ser exibido junto a ele 
// Usa desestrut de obj JS pra buscar props individuais
// Value será repassado ao Indicator, p/ este saber se sua cor de fundo deve ser preenchida (selecionado) ou ñ (ñ selecionado)
// É preciso inserir uma chave (key) a em cada Checkbox renderizado, associando-a ao id do prod, p/ q o React possa 
// fazer a correta associação entre comp JSX e o elem DOM equiv na render. Isto evita o seguinte aviso: 
//     Warning: Each child in a list should have a unique "key" prop.
// RETIFICAÇÃO: ñ posso passar a chave (key) do comp pai (ShoppingList) ao filho c/ o msm nm, pois este é um dos nms 
// de props especiais reservadas pelo React. Então passarei como "id" e no filho a associarei a prop esepcial key. 
// Isto evita erro do tp "Special Props Warning".
// RETIFICAÇÃO 2: Eu estava fazendo a atrib a prop do styled-component Wrapper, a partir do cód do comp 
// Checkbox (arq Checkbox.jsx), o que está errado. O probl foi solucionado ao se alterar cód e passar a prop 
// especial chave (key), associada ao id do prod, no comp Checkbox a partir do comp pai ShoppingList (arq ShoppingList.jsx)
function Checkbox( { /* key,  id,*/ value, title, onClick } ) {
    // Indicator: bolinha do checkbox estilizada p/ styled-components
    // Prop onClick recebe handler p/ evto de clique no elem
    // return <Wrapper onClick={ () => window.alert("Clicou!!") }  >

    // O comp pode receber este handler onClick, p/ o evto de clique, do comp pai e executá-lo. Aqui ele está
    //  recebendo o cód tratador de clique como prop onClick do comp pai.
    // O comp deve receber uma chave (prop key) c/ o cód do prod associado ao checkbox p/ facilitar associção 
    //  comp checkbox / elem DOM na lst (array)
    // RETIFICAÇÃO: Eu estava fazendo a atrib a prop do styled-component Wrapper, a partir do cód do comp 
    // Checkbox (arq Checkbox.jsx), o que está errado. O probl foi solucionado ao se alterar cód e passar a prop 
    // especial chave (key), associada ao id do prod, no comp Checkbox a partir do comp pai ShoppingList (arq ShoppingList.jsx)
    return <Wrapper /* key={key} */ /* key={id} */ onClick={ onClick } /* id={id} */ >
        <Indicator value={value}/>
        {/* Checkbox */}
        { title }
        {/* Exibindo id apenas p/ debug p/ verif aviso: 
            "Warning: Each child in a list should have a unique "key" prop." */}
        {/* <br /> <i> { " - " + id } </i> <br /> */}
    </Wrapper>;
}

export default Checkbox;