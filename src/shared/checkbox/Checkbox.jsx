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
function Checkbox( { value, title, onClick } ) {
    // Indicator: bolinha do checkbox estilizada p/ styled-components
    // Prop onClick recebe handler p/ evto de clique no elem
    // return <Wrapper onClick={ () => window.alert("Clicou!!") }  >

    // O comp pode receber este handler onClick, p/ o evto de clique, do comp pai e executá-lo. Aqui ele está
    //  recebendo o cód tratador de clique como prop onClick do comp pai.
    return <Wrapper onClick={ onClick }  >
        <Indicator value={value}/>
        {/* Checkbox */}
        { title }
    </Wrapper>;
}

export default Checkbox;