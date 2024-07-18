import React from "react";
import { Wrapper } from "./AppHeader.styles";
import { useSelector } from "react-redux";

/* 
Conceitos de estados global x local: vlrs inputs a e b são parte do estado local do comp calculator e são 
    acessados e alters via useState(). Já o res das ações de some e sub, é parte do estado global da app, 
    sendo armazenado no Store, acessado via Redux, de qq parte da app. 

Vlrs <input> a e b, no ex acima, só fazem sentido dentro do comp Calculator.jsx (estado local). Já o result 
    das opers (ações) deles fará sentido e poderá ser acessado de td app, pois estará armazenado no store do 
    Redux (estado global). 
    
P/ ex, podemos exibir o result das opers do Calculator no header da pág (comp AppHeader.jsx), msm este estando 
    num nível hierarq totalmente dif dentro da app, em relação ao Calculator. 
*/


function AppHeader() {
    // Header normal
/*    
    return <header>
        Todo: header
    </header>;
*/
    const result = useSelector( (state) => state.calculator ); // Obtém prop calculator (res última ação comp Calculator), 
                                                               //   parte do estado global app (store).

    // Header estilizado p/ styled-components
    return <Wrapper>
        {/* Todo: header */}
        Alga <span>Shopping</span>
        <span>
    		{ result } {/* Exibe result de ações (opers de calc), calcs dentro do Calculator, no header da app */}
    	</span>
    </Wrapper>;
}

export default AppHeader;